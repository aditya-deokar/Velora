import {useEffect,useMemo,useRef,useState,type ComponentType,type MouseEvent,type ReactNode} from 'react';
import {VELORA_BRAND,RESOURCES,motionDuration,matrixFor,TransformSchema} from '../core';
import {Scene,Surface,SceneErrorBoundary} from '../react';
import {ScenePreview} from './ScenePreview';
import type {PreviewHot} from './connection';
import {BrandAttribution} from './BrandAttribution';
import {GettingStarted} from './GettingStarted';
import {libraryTheme} from './library-theme';
import veloraMark from './velora-mark.webp';
import {TemplateGallery} from './TemplateGallery';
import {QuickShot} from './QuickShot';
import {CompositionPlayer} from './CompositionPlayer';
import {CompositionEditMode,EditMode,editModeRequested} from './EditMode';

/** SOURCE OF TRUTH: SceneLibrary.
 * WHAT: list and navigate the host's validated source recipes through one catalog.
 * Projected row visibility and centered scroll endpoints belong to this list layout.
 * WHY: discovered files, deep links and CLI reopening share load-scene validation.
 * WHERE: ProjectPreview supplies Vite modules; ScenePreview owns selected playback.
 * Tabs (Scenes | Templates | Compositions), quick shots and the composition player are URL state
 * (velora-tab, velora-quick, velora-composition), so back, forward and reload restore the view.
 * children are the host's live app: quick shots slot them into the template's subject.
 */
export type SceneLibraryProps={sources?:Record<string,unknown>;bindings?:Record<string,ComponentType>;hot?:PreviewHot;backHref?:string;
 children?:ReactNode;compositions?:Record<string,unknown>;assetUrls?:Record<string,string>};
type Tab='scenes'|'templates'|'compositions';
const TABS:[Tab,string][]=[['scenes','Scenes'],['templates','Templates'],['compositions','Compositions']];
function studioView(){
 const query=typeof location==='undefined'?new URLSearchParams():new URL(location.href).searchParams;
 const tab=query.get('velora-tab');
 const time=(key:string)=>{const value=Number(query.get(key)??NaN);return Number.isFinite(value)?Math.max(0,value):undefined;};
 return {tab:(tab==='templates'||tab==='compositions'?tab:'scenes') as Tab,quick:query.get('velora-quick')??undefined,composition:query.get('velora-composition')??undefined,
  editComposition:query.get('velora-edit')==='composition',fromComposition:query.get('velora-from-composition')??undefined,cutTime:time('velora-cut-time'),localTime:time('velora-local-time')};
}
const EMPTY_COMPOSITIONS:Record<string,unknown>={};
const EMPTY_SOURCES:Record<string,unknown>={};
const EMPTY_BINDINGS:Record<string,ComponentType>={};
const ROW=150;
// Positive X tilt recedes at the top and approaches the viewer at the bottom.
// The lens stays fixed at the viewport center while the entire list travels through it.
const camera={perspective:1400,rotateX:42};
const focus={distance:1400,fStop:4,focalLength:220,maxBlur:7};
const view=matrixFor(TransformSchema.parse({rotateX:camera.rotateX}));
// Viewport culling consumes the canonical camera matrix, not flat scroll indices.
// Invert the projected vertical coordinate on this list's z=0 plane. Keep a full
// row plus the blur footprint beyond each edge; a visible horizon retains its tail.
function visibleRows(scroll:number,height:number,count:number){
 const localY=(screenY:number)=>{
  const y=screenY-height/2;
  const denominator=camera.perspective*view[5]+y*view[9];
  return denominator<=0?-Infinity:height/2+y*camera.perspective/denominator;
 };
 const top=localY(-3*focus.maxBlur);
 const bottom=localY(height+3*focus.maxBlur);
 return {start:Math.max(0,Math.floor((scroll+top-(height/2-ROW/2))/ROW)-1),
  end:Math.min(count,Math.ceil((scroll+bottom-(height/2-ROW/2))/ROW)+2)};
}
// Image failures are local to the thumbnail; a replacement source retries naturally.
function SnapshotImage({src}:{src:string}){
 const [failed,setFailed]=useState<string>();
 return failed===src?null:<img src={src} alt="" loading="lazy" decoding="async" onError={()=>setFailed(src)}/>;
}
function selection(){return typeof location==='undefined'?undefined:new URL(location.href).searchParams.get('velora-scene')??undefined;}
export function SceneLibrary({sources=EMPTY_SOURCES,bindings=EMPTY_BINDINGS,hot,backHref,children,compositions=EMPTY_COMPOSITIONS,assetUrls}:SceneLibraryProps){
 const [sceneId,setSceneId]=useState(selection);
 const [route,setRoute]=useState(studioView);
 const [search,setSearch]=useState('');
 const [scroll,setScroll]=useState(0);
 const [size,setSize]=useState({width:1200,height:1000});
 const {width,height}=size;
 const scroller=useRef<HTMLDivElement>(null);
 const searchInput=useRef<HTMLInputElement>(null);
 const savedScroll=useRef(0);
 const catalog=useMemo(()=>RESOURCES['resolve-recipes']({sources:Object.entries(sources).map(([path,document])=>({path,document})),bindingPaths:Object.keys(bindings),...(sceneId?{sceneId}:{})}),[sources,bindings,sceneId]);
 const selected=catalog.selected;
 const hasScenes=catalog.scenes.length>0;
 const query=search.trim().toLowerCase();
 const results=useMemo(()=>{
  const entries=catalog.scenes.map((scene,index)=>({scene,number:index+1}));
  if(!query)return entries;
  const terms=query.split(/\s+/);
  return entries.filter(({scene})=>{
   const text=[scene.title,scene.description,scene.id].join(' ').toLowerCase();
   return terms.every(term=>text.includes(term));
  });
 },[catalog.scenes,query]);
 const hasResults=results.length>0;
 const matchCount=`${results.length} ${results.length===1?'match':'matches'}`;
 const updateSearch=(value:string)=>{
  setSearch(value);
  savedScroll.current=0;
  setScroll(0);
  if(scroller.current)scroller.current.scrollTop=0;
 };
 const Component=selected?bindings[selected.binding]:undefined;
 const content=useMemo(()=>Component?<Component/>:null,[Component]);
 useEffect(()=>{const pop=()=>{setSceneId(selection());setRoute(studioView())};window.addEventListener('popstate',pop);return()=>window.removeEventListener('popstate',pop)},[]);
 useEffect(()=>{const element=scroller.current;if(!element)return;const measure=()=>setSize({width:element.clientWidth,height:element.clientHeight});const observer=new ResizeObserver(measure);observer.observe(element);measure();element.scrollTop=savedScroll.current;return()=>observer.disconnect()},[sceneId,Component,hasResults,route.tab,route.quick,route.composition]);
 const destination=(id?:string)=>{const url=new URL(location.href);for(const key of ['velora-edit','velora-from-composition','velora-cut-time','velora-local-time'])url.searchParams.delete(key);if(id)url.searchParams.set('velora-scene',id);else url.searchParams.delete('velora-scene');return url.pathname+url.search+url.hash;};
 const editing=typeof location!=='undefined'&&editModeRequested(location.href);
 const editHref=(id:string)=>{const url=new URL(location.href);url.searchParams.set('velora-scene',id);url.searchParams.set('velora-edit','1');url.hash='';return url.pathname+url.search;};
 const navigate=(event:MouseEvent<HTMLAnchorElement>,id?:string)=>{if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();history.pushState({},'',destination(id));setSceneId(id);setRoute(studioView());};
 // One URL builder for tabs, quick shots and compositions; unrelated host params are preserved.
 const studioHref=(next:{tab?:Tab;composition?:string;edit?:boolean;time?:number})=>{const url=new URL(location.href);for(const key of ['velora-scene','velora-quick','velora-route','velora-params','velora-composition','velora-tab','velora-edit','velora-from-composition','velora-cut-time','velora-local-time'])url.searchParams.delete(key);
  if(next.tab&&next.tab!=='scenes')url.searchParams.set('velora-tab',next.tab);
  if(next.composition){url.searchParams.set('velora-tab','compositions');url.searchParams.set('velora-composition',next.composition);}
  if(next.edit)url.searchParams.set('velora-edit','composition');if(next.time!==undefined)url.searchParams.set('velora-cut-time',String(next.time));return url.pathname+url.search+url.hash;};
 const go=(href:string)=>{history.pushState({},'',href);setSceneId(selection());setRoute(studioView());};
 const follow=(event:MouseEvent<HTMLAnchorElement>,href:string)=>{if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();go(href);};
 const compositionList=useMemo(()=>Object.entries(compositions).map(([path,document])=>{const value=document as {id?:unknown;title?:unknown;scenes?:unknown};
  const scenes=Array.isArray(value?.scenes)?value.scenes as {startMs?:number;durationMs?:number}[]:[];
  return {path,id:typeof value?.id==='string'?value.id:path,title:typeof value?.title==='string'?value.title:path,durationMs:scenes.reduce((end,scene)=>Math.max(end,(scene.startMs??0)+(scene.durationMs??0)),0),document};}),[compositions]);
 if(route.quick)return <QuickShot hot={hot} backHref={studioHref({tab:'templates'})} onBack={()=>go(studioHref({tab:'templates'}))}>{children}</QuickShot>;
 const playing=route.composition?compositionList.find(entry=>entry.path.replace(/^\//,'')===route.composition?.replace(/^\//,'')||entry.id===route.composition):undefined;
 if(route.editComposition&&route.composition){
  const path=(playing?.path??route.composition).replace(/^\//,'');
  return <CompositionEditMode key={path} path={path} document={playing?.document} scenes={catalog.scenes} bindings={bindings} assetUrls={assetUrls} initialTimeMs={route.cutTime}
   backHref={studioHref({tab:'compositions'})} onBack={()=>go(studioHref({tab:'compositions'}))} onOpenScene={(recipe,localMs,globalMs)=>{
    const url=new URL(studioHref({tab:'scenes'}),location.origin);
    for(const [key,value] of Object.entries({'velora-edit':'1','velora-scene':recipe,'velora-from-composition':path,'velora-cut-time':String(globalMs),'velora-local-time':String(localMs)}))url.searchParams.set(key,value);
    go(url.pathname+url.search);
   }}/>;
 }
 if(playing)return <CompositionPlayer key={playing.path} path={playing.path} document={playing.document} scenes={catalog.scenes} bindings={bindings} assetUrls={assetUrls}
  editHref={studioHref({composition:playing.path,edit:true})} backHref={studioHref({tab:'compositions'})} onBack={()=>go(studioHref({tab:'compositions'}))}/>;
 const tabs=<nav className="velora-library-tabs" aria-label="Studio">{TABS.map(([tab,label])=>{const href=studioHref({tab});return <a key={tab} href={href} aria-current={route.tab===tab&&!sceneId?'page':undefined} onClick={event=>follow(event,href)}>{label}</a>;})}</nav>;
 const top=<div className="velora-library-top">
  <div className="velora-library-identity">
   <a href={destination()} onClick={event=>navigate(event)} className="velora-library-brand">
    <img src={veloraMark} width={34} height={34} alt=""/>{VELORA_BRAND.name.toLowerCase()}
   </a>
   <BrandAttribution showName={false}/>
  </div>
  {backHref&&<a href={backHref}>Back to app</a>}
 </div>;
 if(route.tab==='templates'&&!sceneId)return <main data-velora-library="" data-velora-tab="templates"><style>{libraryTheme}</style>{top}{tabs}
  <TemplateGallery onOpen={search=>go(location.pathname+search+location.hash)}/></main>;
 if(route.tab==='compositions'&&!sceneId)return <main data-velora-library="" data-velora-tab="compositions"><style>{libraryTheme}</style>{top}{tabs}
  <section className="velora-gallery" aria-label="Compositions">
   {route.composition&&<div className="velora-library-notice" role="alert" style={{position:'static',margin:'0 auto 16px',maxWidth:900}}>Composition “{route.composition}” was not found.</div>}
   {compositionList.length===0?<div className="velora-compositions"><p style={{color:'#aaa'}}>No compositions yet. Create one with <code>npx velora new video --blueprint product-reel-20s --id reel --route / --json</code>. Files named <code>*.composition.json</code> at the project root appear here.</p></div>:
   <div className="velora-compositions">{compositionList.map(entry=>{const href=studioHref({composition:entry.path}), edit=studioHref({composition:entry.path,edit:true});return <div key={entry.path} className="velora-composition-row"><a href={href} data-composition={entry.id} onClick={event=>follow(event,href)}><strong>{entry.title}</strong><span>{(entry.durationMs/1000).toFixed(1)}s · {entry.path.replace(/^\//,'')}</span></a><a href={edit} aria-label={`Edit ${entry.title}`} onClick={event=>follow(event,edit)}>Edit</a></div>;})}</div>}
  </section></main>;
 // Edit mode receives the recipe exactly as authored, so edits keep the file minimal.
 if(selected&&Component&&editing){
  const back=route.fromComposition?studioHref({composition:route.fromComposition,edit:true,time:route.cutTime}):destination();
  return <EditMode key={selected.id} sceneId={selected.id} title={selected.title} recipe={sources[selected.source]??selected} hot={hot} backHref={back} onBack={()=>go(back)}
   backLabel={route.fromComposition?'Back to composition':undefined} initialTimeMs={route.localTime}>{content}</EditMode>;
 }
 if(selected&&Component)return <ScenePreview key={selected.id} sceneId={selected.id} definition={selected.definition} title={selected.title} backHref={destination()} onBack={()=>{history.pushState({},'',destination());setSceneId(undefined)}} hot={hot} editHref={editHref(selected.id)}>{content}</ScenePreview>;
 const planeWidth=Math.min(940,width-24,Math.max(320,width-64));
 const {start,end}=visibleRows(scroll,height,results.length);
 return <main data-velora-library=""><style>{libraryTheme}</style>
  {top}{tabs}
  {hasScenes&&<div className="velora-library-search" role="search" aria-label="Scene library">
   <input ref={searchInput} type="search" aria-label="Search scenes" placeholder="Search scenes…" autoComplete="off" value={search}
    onChange={event=>updateSearch(event.currentTarget.value)} onKeyDown={event=>{
     if(event.key==='Escape'&&search){event.preventDefault();updateSearch('');}
    }}/>
   {search&&<button type="button" aria-label="Clear search" onClick={()=>{updateSearch('');searchInput.current?.focus();}}>×</button>}
   <span className="velora-library-search-status" role="status">{query?matchCount:''}</span>
  </div>}
  {sceneId&&<div className="velora-library-notice" role="alert">This scene cannot be opened. Correct its source or <a href={destination()} onClick={event=>navigate(event)}>return to scenes</a>.</div>}
  {catalog.issues.length>0&&<details className="velora-library-issues"><summary>Some scene sources need attention ({catalog.issues.length})</summary><ul>{catalog.issues.map((issue,index)=><li key={index}>{issue.path}: {issue.message}</li>)}</ul></details>}
  {!hasScenes?<section className="velora-library-empty"><div><span>YOUR SCENE LIBRARY</span><h1>A place for every perspective.</h1><p>Your app’s scenes appear here as your coding agent creates them.</p><GettingStarted label="Connect your first scene"/></div></section>:
   !hasResults?<section className="velora-library-no-results"><h1>No matching scenes</h1><p>Try a different search.</p></section>:
   <div ref={scroller} className="velora-library-scroll" role="region" aria-label="Scenes" tabIndex={0} onScroll={event=>{savedScroll.current=event.currentTarget.scrollTop;setScroll(event.currentTarget.scrollTop)}}>
    <div style={{height:`calc(var(--velora-library-viewport) + ${Math.max(0,(results.length-1)*ROW)}px)`}}>
     <div className="velora-library-stage">
      <SceneErrorBoundary><Scene camera={camera} focus={focus} style={{width:'100%',height:'100%'}}>
       <Surface id="scene-list" transform={{y:-scroll}} style={{position:'absolute',left:(width-planeWidth)/2,top:height/2-110-ROW/2,width:planeWidth,height:1}}>
        <Surface id="scene-list-heading" style={{position:'absolute',top:0,width:planeWidth,height:110}}><header className="velora-library-heading"><h1>Your scenes</h1><span>{query?matchCount:`${catalog.scenes.length} perspectives`}</span></header></Surface>
        {results.slice(start,end).map(({scene,number},index)=>{const row=start+index;return <Surface key={scene.id} id={`scene-row-${scene.id}`} style={{position:'absolute',top:110+row*ROW,width:planeWidth,height:ROW}}>
          <a className="velora-scene-row" data-scene-id={scene.id} onFocus={event=>{if(event.currentTarget.matches(':focus-visible')&&scroller.current)scroller.current.scrollTop=row*ROW}} href={destination(scene.id)} onClick={event=>navigate(event,scene.id)}>
           <span className="velora-scene-number">{String(number).padStart(2,'0')}{scene.snapshot&&<SnapshotImage src={scene.snapshot.image}/>}</span><span className="velora-scene-copy"><strong>{scene.title}</strong><span>{scene.description||'A new perspective on your product'}</span></span>
           <span className="velora-scene-duration">{Math.round((scene.definition.motion?motionDuration(scene.definition.motion):0)/1000)}s <span aria-hidden="true">↗</span></span>
          </a>
         </Surface>})}
       </Surface>
      </Scene></SceneErrorBoundary>
     </div>
    </div>
   </div>}
  {hasResults&&<p className="velora-library-hint">{results.length>1?'Scroll to explore · Select a scene to watch':'Select a scene to watch'}</p>}
 </main>;
}
