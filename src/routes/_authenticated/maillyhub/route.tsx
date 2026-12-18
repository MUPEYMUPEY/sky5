import { useEffect } from 'react';
import { createFileRoute,Outlet } from '@tanstack/react-router';
export const Route=createFileRoute('/_authenticated/maillyhub')({head:()=>({meta:[{title:'MAILLY HUB — Espace de travail'},{name:'description',content:'Agents, contacts et conversations MAILLY HUB.'},{property:'og:title',content:'MAILLY HUB — Espace de travail'},{property:'og:description',content:'Agents, contacts et conversations MAILLY HUB.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:MaillyLayout});
function MaillyLayout(){useEffect(()=>{document.body.classList.add('maillyhub-theme');return()=>{document.body.classList.remove('maillyhub-theme');};},[]);return <div className="maillyhub-theme"><Outlet/></div>;}
