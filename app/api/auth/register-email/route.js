import { prisma } from '@/lib/prisma';
import { createSession } from '@/lib/auth';
import { hashPassword, EMAIL_RE } from '@/lib/password';
import { rateLimit } from '@/lib/rate';
import { roleForEmail, homeForRole } from '@/lib/roles';
import { json, bad, tooMany, clientIp } from '@/lib/http';

export async function POST(req) {
  let b; try { b = await req.json(); } catch { return bad('Invalid request'); }
  const email = String(b.email || '').trim().toLowerCase();
  const password = String(b.password || '');
  const name = String(b.name || '').trim(), city = String(b.city || '').trim(), locality = String(b.locality || '').trim();

  if (!EMAIL_RE.test(email) || email.length > 120) return bad('Enter a valid email address');
  if (password.length < 8) return bad('Password must be at least 8 characters');
  if (password.length > 128) return bad('Password is too long');
  if (name.length < 2 || name.length > 60) return bad('Enter your full name');
  if (!city || !locality || city.length > 60 || locality.length > 80) return bad('Enter your city and mohalla');
  if (b.consent !== true) return bad('Please accept the program rules to continue');

  const ip = rateLimit(`regmail:ip:${clientIp(req)}`, 10, 10 * 60e3);
  if (!ip.ok) return tooMany(ip.retryAfter);

  // Email is not verified here, so staff emails must sign in with Google (which verifies the email).
  if (roleForEmail(email)) return bad('This email is for staff. Please use "Continue with Google".', 403);

  const exists = await prisma.user.findFirst({ where: { email: { equals: email, mode: 'insensitive' } } });
  if (exists) return bad('This email is already registered. Please log in.', 409);

  let user;
  try {
    user = await prisma.user.create({ data: { email, name, city, locality, passwordHash: await hashPassword(password), role: 'CITIZEN' } });
  } catch (e) {
    if (e.code === 'P2002') return bad('This email is already registered. Please log in.', 409);
    throw e;
  }
  await createSession(user);
  return json({ ok: true, user: { name: user.name }, home: homeForRole(user.role) });
}
