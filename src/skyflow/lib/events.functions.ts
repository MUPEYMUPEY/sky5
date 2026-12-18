import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { BROWSER_APP_EVENTS } from './events';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';

export const appointmentCreated = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator(d => z.object({ id: z.string().uuid() }).strict().parse(d))
  .handler(async ({ context, data }) => {
    const { notifyAppointmentCreated } = await import('./events.server');
    const result = await notifyAppointmentCreated(context.supabase, context.userId, data.id);
    return { ok: result !== null };
  });

/** Relay for apps that write from the browser; the server re-reads the row under the caller's session. */
export const appRecordCreated = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator(d => z.object({ event: z.enum(BROWSER_APP_EVENTS), id: z.string().uuid() }).strict().parse(d))
  .handler(async ({ context, data }) => {
    const { emitAppEvent } = await import('./events.server');
    const result = await emitAppEvent(context.supabase, context.userId, data.event, data.id);
    return { ok: result !== null };
  });
