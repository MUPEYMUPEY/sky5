import { sy } from '@/skysygn/lib/db';
import { supabaseAdmin } from '@/integrations/supabase/client.server';
import { fieldsSchema, isDrawnSignature } from './signing-schema';
import { z } from 'zod';
async function hash(bytes: Uint8Array) {
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', Uint8Array.from(bytes).buffer))).map(b => b.toString(16).padStart(2, '0')).join('');
}
// Caller must authorize access before invoking this helper.
export async function buildSignedPdf(documentId: string) {
    const { data: doc } = await sy(supabaseAdmin).from('sygn_documents').select('*').eq('id', documentId).single();
    if (!doc || doc.status !== 'signed') throw new Error('Tous les destinataires doivent signer avant l’export final.');
    const { data: recipients } = await sy(supabaseAdmin).from('sygn_recipients').select('*').eq('document_id', documentId).order('signer_index');
    const { data: blob } = await supabaseAdmin.storage.from('skysygn-documents').download(doc.storage_path);
    if (!blob || !recipients) throw new Error('Document indisponible.');
    const { PDFDocument, StandardFonts, rgb } = await import('pdf-lib');
    const original = new Uint8Array(await blob.arrayBuffer());
    if (await hash(original) !== doc.original_hash) throw new Error('L’intégrité du document n’est pas vérifiée.');
    const pdf = await PDFDocument.load(original);
    const font = await pdf.embedFont(StandardFonts.Helvetica);
    const italic = await pdf.embedFont(StandardFonts.TimesRomanItalic);
    const safe = (v: string) => v.normalize('NFKD').replace(/[^\x20-\x7E]/g,'').slice(0,300);
    for (const f of fieldsSchema.parse(doc.fields)) {
      const recipient = recipients.find(r => r.signer_index === f.signer);
      const values = z.record(z.string(),z.string()).parse(recipient?.field_values ?? {});
      const value = values[f.id];
      const page = pdf.getPage(f.page - 1);
      if (!value || !page) continue;
      const { width, height } = page.getSize();
      if (isDrawnSignature(value)) {
        const img = await pdf.embedPng(value);
        const boxW = width * f.width, boxH = height * f.height;
        const scale = Math.min(boxW / img.width, boxH / img.height);
        page.drawImage(img, { x: width * f.x + (boxW - img.width * scale) / 2, y: height * (1 - f.y - f.height) + (boxH - img.height * scale) / 2, width: img.width * scale, height: img.height * scale });
        continue;
      }
      const text = safe(value);
      const selectedFont = f.kind === 'signature' || f.kind === 'initials' ? italic : font;
      const maxSize = f.kind === 'signature' ? 24 : 12;
      const size = Math.min(maxSize, (width * f.width - 6) / Math.max(selectedFont.widthOfTextAtSize(text,1),1));
      page.drawText(text, { x: width*f.x+3, y: height*(1-f.y-f.height)+height*f.height/3, size, font: selectedFont, color: rgb(0.15,0.2,0.35) });
    }
    const certificate = pdf.addPage([595,842]);
    certificate.drawText('SkySygn - Journal de signature', { x:40,y:795,size:20,font });
    const lines = [doc.title, `Empreinte SHA-256 du PDF original :`, doc.original_hash, 'Signature electronique simple - identite declaree, non certifiee.', 'Consentement explicite recueilli pour chaque signature.', ...recipients.flatMap(r => ['', `Signataire : ${r.signature_name ?? r.name}`, `Horodatage UTC : ${r.signed_at}`, `Adresse IP transmise : ${r.ip_address ?? 'Non disponible'}`, `Appareil declare : ${(r.user_agent ?? '').slice(0,85)}`])];
    let y = 755;
    for (const line of lines) { certificate.drawText(safe(line), { x:40,y,size:10,font }); y-=20; }
    const bytes = await pdf.save();
    return { bytes, title: `${doc.title}-signe.pdf`, hash: await hash(bytes) };
}
