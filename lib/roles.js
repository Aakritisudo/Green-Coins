// Phones listed in env become officers/workers when they sign in (same pattern as ADMIN_PHONES).
const list = name => (process.env[name] || '').split(',').map(x => x.trim()).filter(Boolean);
export function roleForPhone(phone) {
  if (list('ADMIN_PHONES').includes(phone)) return 'ADMIN';
  if (list('MUNICIPAL_PHONES').includes(phone)) return 'MUNICIPAL';
  if (list('WORKER_PHONES').includes(phone)) return 'WORKER';
  return null;
}
// Google accounts have no phone, so staff can also be listed by email (comma-separated).
const emails = name => list(name).map(x => x.toLowerCase());
export function roleForEmail(email) {
  const e = String(email || '').trim().toLowerCase();
  if (!e) return null;
  if (emails('ADMIN_EMAILS').includes(e)) return 'ADMIN';
  if (emails('MUNICIPAL_EMAILS').includes(e)) return 'MUNICIPAL';
  if (emails('WORKER_EMAILS').includes(e)) return 'WORKER';
  return null;
}
export const homeForRole = role => role === 'ADMIN' ? '/admin' : role === 'MUNICIPAL' ? '/municipal' : role === 'WORKER' ? '/worker' : '/dashboard';
export const isOfficer = u => u.role === 'MUNICIPAL' || u.role === 'ADMIN';
