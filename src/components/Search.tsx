import { useState, useRef } from 'react';
import { projects, sectionMeta, experience, skillCategories, type Project, type SectionId } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';

export default function Search({onProject}:{onProject:(p:Project)=>void}){
  const modal=useRef<HTMLDialogElement>(null);
  const [term,setTerm]=useState('');
  const {scrollTo,lock,unlock}=useSmoothScroll();
  const q=term.trim().toLowerCase();
  const cards=projects.filter(p=>[p.id,p.title,p.genre,p.logline,...p.stack,...p.features,...p.build].join(' ').toLowerCase().includes(q));
  const sections=(Object.keys(sectionMeta) as SectionId[]).filter(id=>{
    const notes=id==='skills'?skillCategories.flatMap(c=>c.skills.map(s=>s.name)):
      id==='story'?experience.map(e=>e.company):[];
    return [sectionMeta[id].card,sectionMeta[id].nav,...notes].join(' ').toLowerCase().includes(q);
  });
  function dismiss() {modal.current?.close();unlock()}
  return <>
    <button type="button" aria-label="Search portfolio" className="grid h-10 w-9 place-items-center hover:text-crimson-2"
      onClick={()=>{setTerm('');lock();modal.current?.showModal();modal.current?.querySelector('input')?.focus()}}>
      <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden><circle cx="10" cy="10" r="8"/><path d="M16 16l6 6"/></svg>
    </button>
    <dialog ref={modal} aria-label="Search portfolio" data-lenis-prevent className="m-auto max-h-[78svh] w-[min(92vw,600px)] overflow-y-auto rounded-xl bg-ink-2 text-bone shadow-lg backdrop:bg-black/80"
      onCancel={e=>{e.preventDefault();dismiss()}} onClick={e=>{if(e.target===modal.current)dismiss()}}>
      <div>
        <div className="sticky top-0 flex items-center gap-2 bg-ink-3 px-5 py-4">
          <input type="search" aria-label="Search projects or sections" className="min-w-0 flex-1 text-base outline-none" placeholder="Search projects or sections" value={term} onChange={e=>setTerm(e.target.value)}/>
          <button aria-label="Close search" className="h-9 w-9" onClick={dismiss}>✕</button>
        </div>
        <div className="py-3">
          {cards.map(p=><button key={p.id} onClick={()=>{dismiss();onProject(p)}} className="flex w-full items-center gap-4 px-5 py-2 hover:bg-white/10"><img className="w-16 rounded" alt="" src={`/assets/${p.id}.webp`}/>{p.title}</button>)}
          {sections.map(id=><button key={id} className="block w-full px-5 py-3 text-left text-mist hover:bg-white/10" onClick={()=>{dismiss();scrollTo('#'+id)}}>{sectionMeta[id].nav}</button>)}
          {!cards.length&&!sections.length&&<p className="p-5">No matches. Try Python or React.</p>}
        </div>
      </div>
    </dialog>
  </>
}
