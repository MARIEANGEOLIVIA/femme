// Un « jour » est une chaîne AAAA-MM-JJ, comme dans l'API.
export const toIso = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const fromIso = (day) => new Date(`${day}T00:00:00`);

export const todayIso = () => toIso(new Date());

export function addDays(day, count) {
  const d = fromIso(day);
  d.setDate(d.getDate() + count);
  return toIso(d);
}
