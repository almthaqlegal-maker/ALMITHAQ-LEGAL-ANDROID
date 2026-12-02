// Cloudflare Worker scheduled task: creates one-day-before hearing reminders.
// Deploy as a separate Worker with D1 binding DB and cron trigger: 0 * * * *
export default {
  async scheduled(controller, env, ctx) {
    // Calculate tomorrow using the office's local UTC offset (Egypt: +2 winter, +3 summer).
    const offset = Number(env.TZ_OFFSET_HOURS ?? 2);
    const localNow = new Date(Date.now() + offset * 60 * 60 * 1000);
    const tomorrow = new Date(Date.UTC(localNow.getUTCFullYear(), localNow.getUTCMonth(), localNow.getUTCDate() + 1)).toISOString().slice(0, 10);
    const hearings = await env.DB.prepare(`
      SELECT h.id AS hearing_id, h.hearing_date, h.court, h.visible_to_client,
             c.id AS case_id, c.case_number, c.year, c.lawyer_id, c.client_id
      FROM hearings h JOIN cases c ON c.id=h.case_id
      WHERE date(h.hearing_date)=?
    `).bind(tomorrow).all();

    for (const h of hearings.results) {
      const recipients = await env.DB.prepare(`
        SELECT id FROM users WHERE active=1 AND (
          role='admin' OR (role='lawyer' AND id=?) OR (role='client' AND id=? AND ?=1)
        )
      `).bind(h.lawyer_id || -1, h.client_id, h.visible_to_client).all();

      const title = 'تذكير بموعد جلسة غدًا';
      const body = `القضية ${h.case_number} لسنة ${h.year} – ${h.court || 'المحكمة غير محددة'} – موعد الجلسة: ${h.hearing_date}`;
      for (const recipient of recipients.results) {
        await env.DB.prepare(`
          INSERT OR IGNORE INTO notifications(user_id,hearing_id,title,body,kind)
          VALUES(?,?,?,?,'hearing_reminder')
        `).bind(recipient.id,h.hearing_id,title,body).run();
      }
    }
  }
};
