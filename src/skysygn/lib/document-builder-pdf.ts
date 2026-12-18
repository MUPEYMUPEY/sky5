import { PDFDocument, StandardFonts, rgb, type PDFFont } from 'pdf-lib';
import type { BuilderDocument } from './document-builder-schema';
const W=595.28,H=841.89,M=50,BOTTOM=55;
const ink=(hex:string)=>rgb(parseInt(hex.slice(1,3),16)/255,parseInt(hex.slice(3,5),16)/255,parseInt(hex.slice(5,7),16)/255);
// Built-in PDF fonts use WinAnsi: retain supported French text, replace unsupported glyphs explicitly.
export function pdfText(text:string,font:PDFFont) {return Array.from(text.replace(/\t/g,'    ')).map(c=>{try{font.encodeText(c);return c;}catch{return '?';}}).join('');}
export function wrapText(text:string,font:PDFFont,size:number,width:number):string[] {
  const lines:string[]=[];
  for(const paragraph of pdfText(text,font).split('\n')) {
    let line='';
    for(const word of paragraph.split(/\s+/)) {
      if(font.widthOfTextAtSize(line?`${line} ${word}`:word,size)<=width){line=line?`${line} ${word}`:word;continue;}
      if(line){lines.push(line);line='';}
      for(const c of word){if(line&&font.widthOfTextAtSize(line+c,size)>width){lines.push(line);line='';}line+=c;}
    }
    lines.push(line);
  }
  return lines;
}
export async function renderBuilderPdf(doc:BuilderDocument,loadAsset:(path:string)=>Promise<Uint8Array>) {
  const pdf=await PDFDocument.create();
  const font=await pdf.embedFont(doc.theme.fontFamily as StandardFonts);
  const bold=await pdf.embedFont(doc.theme.fontFamily==='Times-Roman'?StandardFonts.TimesRomanBold:doc.theme.fontFamily==='Courier'?StandardFonts.CourierBold:StandardFonts.HelveticaBold);
  let page=pdf.addPage([W,H]),y=H-M;
  const paint=()=>page.drawRectangle({x:0,y:0,width:W,height:H,color:ink(doc.theme.backgroundColor)});
  paint();
  const next=()=>{if(pdf.getPageCount()>=500)throw new Error('Document trop volumineux.');page=pdf.addPage([W,H]);paint();y=H-M;};
  const ensure=(height:number)=>{if(y-height<BOTTOM)next();};
  const image=async(path:string,width:number)=>{const bytes=await loadAsset(path);const img=/\.png$/i.test(path)?await pdf.embedPng(bytes):await pdf.embedJpg(bytes);const h=Math.min(350,img.height*width/img.width);const w=img.width*h/img.height;ensure(h+15);page.drawImage(img,{x:M,y:y-h,width:w,height:h});y-=h+15;};
  if(doc.theme.logoUrl)await image(doc.theme.logoUrl,doc.theme.logoWidth);
  const text=(value:string,size:number,usedFont:PDFFont,color:string,background:string|null=null,align='left',width=W-2*M)=>{
    const lines=wrapText(value,usedFont,size,width-(background?20:0));const lh=size*1.4;
    for(const line of lines){ensure(lh+4);if(background)page.drawRectangle({x:M,y:y-lh-2,width,height:lh+4,color:ink(background)});const tw=usedFont.widthOfTextAtSize(line,size);const x=align==='center'?M+(width-tw)/2:align==='right'?M+width-tw:M+(background?10:0);page.drawText(line,{x,y:y-size,size,font:usedFont,color:ink(color)});y-=lh;}
    y-=10;
  };
  text(doc.title,25,bold,doc.theme.primaryColor);
  for(const b of doc.content){
    if(b.kind==='pageBreak'){next();continue;}
    if(b.kind==='image'){if(b.assetPath)await image(b.assetPath,b.imageWidth);if(b.text)text(b.text,10,font,b.color??doc.theme.textColor,null,b.align);continue;}
    if(b.kind==='table'){
      const columns=Math.max(1,...b.rows.map(r=>r.length));const cw=(W-2*M)/columns;
      for(const [index,row] of b.rows.entries()){
        const used=index===0?bold:font;const cells=Array.from({length:columns},(_,i)=>wrapText(row[i]??'',used,b.fontSize,cw-16));const lineCount=Math.max(1,...cells.map(c=>c.length));let offset=0;
        while(offset<lineCount){ensure(b.fontSize*1.4+16);const available=Math.max(1,Math.floor((y-BOTTOM-16)/(b.fontSize*1.4)));const count=Math.min(available,lineCount-offset);const height=count*b.fontSize*1.4+16;
          for(let c=0;c<columns;c++){page.drawRectangle({x:M+c*cw,y:y-height,width:cw,height,color:ink(index===0?(b.background??doc.theme.blockColor):doc.theme.backgroundColor),borderColor:ink(doc.theme.accentColor),borderWidth:0.5});for(let l=0;l<count;l++){const line=cells[c]?.[offset+l]??'';page.drawText(line,{x:M+c*cw+8,y:y-8-b.fontSize-l*b.fontSize*1.4,size:b.fontSize,font:used,color:ink(b.color??doc.theme.textColor)});}}y-=height;offset+=count;if(offset<lineCount)next();
        }
      }y-=15;continue;
    }
    if(b.kind==='heading')ensure(b.fontSize*1.4+40);
    text(b.kind==='list'?b.text.split('\n').map(t=>`• ${t}`).join('\n'):b.text,b.fontSize,b.kind==='heading'?bold:font,b.color??(b.kind==='heading'?doc.theme.primaryColor:doc.theme.textColor),b.background??(b.kind==='callout'?doc.theme.blockColor:null),b.align);
    if(b.kind==='signature'){ensure(55);y-=45;page.drawLine({start:{x:M,y},end:{x:M+230,y},color:ink(doc.theme.accentColor),thickness:0.7});y-=15;}
  }
  const pages=pdf.getPages();pages.forEach((p,i)=>p.drawText(`${i+1} / ${pages.length}`,{x:W-M-45,y:28,size:9,font,color:ink(doc.theme.textColor)}));
  return {bytes:await pdf.save(),pageCount:pages.length};
}
