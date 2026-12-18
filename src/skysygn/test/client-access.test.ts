import { describe, expect, it } from 'vitest';
import { canAccessSharedDocument, clientSchema, signingTarget } from '@/skysygn/lib/client-access';
const client = { owner_id: 'entreprise-a', email: 'client@example.com' };
const recipient = { owner_id: 'entreprise-a', email: 'client@example.com' };
describe('Client document permissions', () => {
  it('requires the email to be authorized by the document owner', () => {
    expect(canAccessSharedDocument('client@example.com', 'entreprise-a', [], [recipient])).toBe(false);
    expect(canAccessSharedDocument('client@example.com', 'entreprise-a', [client], [recipient])).toBe(true);
  });
  it('requires an explicit share even for an authorized email', () => {
    expect(canAccessSharedDocument('client@example.com', 'entreprise-a', [client], [])).toBe(false);
  });
  it('does not reuse authorization from another business', () => {
    expect(canAccessSharedDocument('client@example.com', 'entreprise-b', [client], [{ ...recipient, owner_id: 'entreprise-b' }])).toBe(false);
  });
  it('never grants access to another recipient', () => {
    expect(canAccessSharedDocument('intrus@example.com', 'entreprise-a', [client], [recipient])).toBe(false);
  });
  it('normalizes email case and surrounding whitespace', () => {
    expect(clientSchema.parse({ name: 'Client', email: 'CLIENT@EXAMPLE.COM' }).email).toBe('client@example.com');
    expect(canAccessSharedDocument(' CLIENT@EXAMPLE.COM ', 'entreprise-a', [client], [recipient])).toBe(true);
  });
  it('requires exactly one signing access mode', () => {
    expect(signingTarget({})).toBe(false);
    expect(signingTarget({ token: 'token', recipientId: 'recipient' })).toBe(false);
    expect(signingTarget({ token: 'token' })).toBe(true);
    expect(signingTarget({ recipientId: 'recipient' })).toBe(true);
  });
});
