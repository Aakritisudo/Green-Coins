import { prisma } from '@/lib/prisma';
import { createSession } from '@/lib/auth';
import { verifyPassword, DUMMY_HASH, EMAIL_RE } from '@/lib/password';
import { rateLimit } from '@/lib/rate';
import { homeForRole } from '@/lib/roles';
import { json, bad, tooMany, clientIp } from '@/lib/http';

export async function POST(req) {
  let b; try { b = await req.json(); } catch { return bad('Invalid request'); }
  const email = String(b.email || '').trim().toLowerCase();
  const password = String(b.password || '');
  if (!EMAIL_RE.test(email) || !password || password.length > 128) return bad('Enter your email and password');

  const ip = rateLimit(`loginmail:ip:${clientIp(req)}`, 20, 10 * 60e3);
  if (!ip.ok) return tooMany(ip.retryAfter);
  const em = rateLimit(`loginmail:email:${email}`, 8, 15 * 60e3);
  if (!em.ok) return tooMany(em.retryAfter);

  const user = await prisma.user.findFirst({ where: { email: { equals: email, mode: 'insensitive' } } });
  const ok = await verifyPassword(password, user?.passwordHash || DUMMY_HASH);
  if (!user || !user.passwordHash || !ok) return bad('Incorrect email or password.', 401);

  await createSession(user);
  return json({ ok: true, user: { name: user.name }, home: homeForRole(user.role) });
}
