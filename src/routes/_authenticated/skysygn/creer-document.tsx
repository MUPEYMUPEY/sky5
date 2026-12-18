import { createFileRoute } from '@tanstack/react-router';
import { DocumentBuilder, editableDocumentsOptions } from '@/skysygn/components/document-builder';
export const Route=createFileRoute('/_authenticated/skysygn/creer-document')({
  head:()=>({meta:[{title:'Créer un document — SkySygn'},{name:'description',content:'Rédigez et personnalisez vos documents avec l’assistant IA SkySygn.'},{property:'og:title',content:'Créer un document — SkySygn'},{property:'og:description',content:'Création et personnalisation de documents professionnels.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'noindex'}]}),
  loader:({context})=>context.queryClient.ensureQueryData(editableDocumentsOptions),
  component:DocumentBuilder,
});
