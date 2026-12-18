import { z } from 'zod';

export const normalizeEmail = (email: string) => email.trim().toLowerCase();
export const clientSchema = z.object({ name: z.string().trim().min(2).max(100), email: z.email().max(255).transform(normalizeEmail) });
export type Client = { id: string; owner_id: string; name: string; email: string; created_at: string };
export function canAccessSharedDocument(email: string, ownerId: string, clients: { owner_id: string; email: string }[], recipients: { owner_id: string; email: string }[]) {
  const normalized = normalizeEmail(email);
  return clients.some(c => c.owner_id === ownerId && normalizeEmail(c.email) === normalized)
    && recipients.some(r => r.owner_id === ownerId && normalizeEmail(r.email) === normalized);
}
export function signingTarget(input: { token?: string | undefined; recipientId?: string | undefined }) {
  return Boolean(input.token) !== Boolean(input.recipientId);
}
