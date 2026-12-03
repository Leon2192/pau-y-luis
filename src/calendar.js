const escapeField = (value) => value
  .replaceAll('\\', '\\\\')
  .replace(/\r\n|\r|\n/g, '\\n')
  .replaceAll(';', '\\;')
  .replaceAll(',', '\\,');

const timestamp = (date) => new Date(date).toISOString().replace(/[-:]|\.\d{3}/g, '');

export function downloadCalendar({ names, start, end, ceremony: { venue, address } }) {
  const title = `Boda de ${names.join(' y ')}`;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Paula y Luis//Invitacion de boda//ES',
    'BEGIN:VEVENT',
    'UID:paula-y-luis-boda@invitacion.local',
    `DTSTAMP:${timestamp(new Date())}`,
    `DTSTART:${timestamp(start)}`,
    `DTEND:${timestamp(end)}`,
    `SUMMARY:${escapeField(title)}`,
    `LOCATION:${escapeField(`${venue}, ${address}`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ];
  const url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'boda-paula-y-luis.ics';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
