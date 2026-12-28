/* Arquivo .ics (calendário) de uma consulta: o navegador baixa e o celular abre na agenda */
export function buildIcs(opts: {
  id: string;
  title: string;
  /** "2026-10-21" */
  date: string;
  /** "09:00" */
  time: string;
  minutes: number;
  description?: string;
  location?: string;
}) {
  const stamp = (date: string, time: string, plus = 0) => {
    const [h, m] = time.split(":").map(Number);
    const total = h * 60 + m + plus;
    const hh = String(Math.floor(total / 60)).padStart(2, "0");
    const mm = String(total % 60).padStart(2, "0");
    return `${date.replaceAll("-", "")}T${hh}${mm}00`;
  };
  const esc = (s: string) => s.replace(/[\;,]/g, (ch) => `\\${ch}`).replace(/\n/g, "\\n");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Agendamento//PT-BR",
    "BEGIN:VEVENT",
    `UID:${opts.id}@agendamento`,
    `DTSTAMP:${stamp(opts.date, opts.time)}`,
    `DTSTART:${stamp(opts.date, opts.time)}`,
    `DTEND:${stamp(opts.date, opts.time, opts.minutes)}`,
    `SUMMARY:${esc(opts.title)}`,
    opts.description ? `DESCRIPTION:${esc(opts.description)}` : "",
    opts.location ? `LOCATION:${esc(opts.location)}` : "",
    "END:VEVENT",
    "END:VCALENDAR",
  ]
    .filter(Boolean)
    .join("\r\n");
}
