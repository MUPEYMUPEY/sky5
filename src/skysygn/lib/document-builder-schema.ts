import { z } from 'zod';
const color = z.string().regex(/^#[0-9a-fA-F]{6}$/);
export const themeSchema = z.object({
  primaryColor: color.default('#18212f'), textColor: color.default('#263340'),
  backgroundColor: color.default('#ffffff'), accentColor: color.default('#16806a'),
  blockColor: color.default('#edf3f1'), fontFamily: z.enum(['Helvetica','Times-Roman','Courier']).default('Helvetica'),
  logoUrl: z.string().max(300).nullable().default(null), logoWidth: z.number().min(30).max(200).default(90),
});
export const blockSchema = z.object({
  id: z.string().min(1).max(100), kind: z.enum(['heading','paragraph','list','table','callout','signature','image','pageBreak']),
  text: z.string().max(20000).default(''), rows: z.array(z.array(z.string().max(2000)).max(6)).max(100).default([]),
  assetPath: z.string().max(300).nullable().default(null), color: color.nullable().default(null),
  background: color.nullable().default(null), align: z.enum(['left','center','right']).default('left'),
  fontSize: z.number().min(9).max(30).default(12), imageWidth: z.number().min(40).max(495).default(300),
});
export const builderSchema = z.object({ title: z.string().trim().min(1).max(200), theme: themeSchema, content: z.array(blockSchema).max(200) });
export type BuilderDocument = z.infer<typeof builderSchema>;
export type DocumentBlock = z.infer<typeof blockSchema>;
export const blankDocument = (): BuilderDocument => ({ title: 'Nouveau document', theme: themeSchema.parse({}), content: [] });
export const newBlock = (kind: DocumentBlock['kind']): DocumentBlock => blockSchema.parse({id:crypto.randomUUID(),kind,text:kind==='heading'?'Titre de section':kind==='signature'?'Nom du signataire :\nDate :\nSignature :':'',fontSize:kind==='heading'?20:12,rows:kind==='table'?[['Désignation','Quantité','Montant'],['','','']]:[]});
export function assertOwnedAsset(path: string, userId: string) {
  if (!path.startsWith(`${userId}/assets/`) || path.includes('..') || !/\.(png|jpg|jpeg)$/i.test(path)) throw new Error('Image inaccessible.');
}
