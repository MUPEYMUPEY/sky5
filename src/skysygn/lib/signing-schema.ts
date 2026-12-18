import { z } from 'zod';

export const fieldKinds = ['signature', 'initials', 'name', 'date', 'text', 'checkbox', 'select'] as const;
export const fieldSchema = z.object({
  id: z.string().uuid(), kind: z.enum(fieldKinds), page: z.number().int().min(1).max(500),
  x: z.number().min(0).max(0.85), y: z.number().min(0).max(0.94),
  width: z.number().min(0.05).max(0.4), height: z.number().min(0.02).max(0.15),
  signer: z.number().int().min(0).max(9),
});
export const fieldsSchema = z.array(fieldSchema).max(100);
export type SigningField = z.infer<typeof fieldSchema>;
export const recipientSchema = z.object({ name: z.string().trim().min(2).max(100), email: z.email().max(255) });
// A drawn signature is a PNG data URL; typed values stay short (checked in the handler).
export const MAX_DRAWN_SIGNATURE = 150_000;
export const signatureSchema = z.object({
  token: z.string().regex(/^[a-f0-9]{64}$/), name: z.string().trim().min(2).max(100),
  consent: z.literal(true), values: z.record(z.string().uuid(), z.string().max(MAX_DRAWN_SIGNATURE)),
  geo: z.object({ lat: z.number().min(-90).max(90), lng: z.number().min(-180).max(180), accuracy: z.number().min(0).max(100000), capturedAt: z.string().max(40) }).optional(),
});
export const isDrawnSignature = (v: string) => /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(v);
export const tokenSchema = z.object({ token: z.string().regex(/^[a-f0-9]{64}$/) });
export const MAX_FILE_SIZE = 20 * 1024 * 1024;
export function validateFile(file: { size: number; type: string }) {
  if (file.type !== 'application/pdf') throw new Error('Importez un document PDF.');
  if (file.size > MAX_FILE_SIZE) throw new Error('Le PDF ne doit pas dépasser 20 Mo.');
  if (file.size === 0) throw new Error('Ce fichier est vide.');
}