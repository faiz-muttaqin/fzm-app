'use strict';
const $ = id => document.getElementById(id);
const icons = {
 tool:'<path d="m14 6 4-4a6 6 0 0 1-7 9L4 18a2 2 0 1 0 3 3l7-7a6 6 0 0 0 8-7l-4 4-4-5Z"/>',
 game:'<path d="M7 7h10a5 5 0 0 1 5 5l-1 5a3 3 0 0 1-5 1l-2-2h-4l-2 2a3 3 0 0 1-5-1l-1-5a5 5 0 0 1 5-5Z"/><path d="M7 10v6m-3-3h6m7-1h.01m3 2h.01"/>',
 lab:'<path d="M9 3h6m-5 0v7l-6 9a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-9V3M8 16h8"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'
};
let apps=[], category='All', query='';
const node=(tag,cls,value)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(value!==undefined)el.textContent=value;return el;};
function safeUrl(value,local=false){
 if(typeof value!=='string'||!value.trim())return null;
 try{const u=new URL(value,document.baseURI);return u.protocol==='https:'||(local&&u.origin===location.origin&&['http:','https:'].includes(u.protocol))?u:null;}catch{return null;}
}
function svgIcon(key){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.innerHTML=Object.hasOwn(icons,key)?icons[key]:icons.grid;return svg;}
function card(app){
 const url=safeUrl(app.url), live=app.status==='live'&&!!url;
 const article=node('article','app'+(live?' live':''));
 const preview=node('div','preview');preview.append(svgIcon(app.icon));
 const thumbnail=safeUrl(app.thumbnail,true);
 if(thumbnail){const img=node('img');img.src=thumbnail.href;img.alt='';img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';img.addEventListener('error',()=>img.remove(),{once:true});preview.append(img);}
 const content=node('div','content'),meta=node('div','meta');
 meta.append(node('span','',app.category),node('span','status'+(live?' live':''),live?'Available':'Planned'));
 const bottom=node('div','app-bottom');bottom.append(node('span','domain',url?url.hostname:'Not published'));
 if(live){const link=node('a','app-link','Open app ↗');link.href=url.href;link.setAttribute('aria-label','Open '+app.name);bottom.append(link);}
 else bottom.append(node('span','planned','Coming soon'));
 content.append(meta,node('h3','',app.name),node('p','',app.description||''),bottom);article.append(preview,content);return article;
}
function render(){
 const q=query.trim().toLowerCase();const filtered=apps.filter(a=>(category==='All'||a.category===category)&&[a.name,a.description,a.url,a.category,...(Array.isArray(a.tags)?a.tags:[])].join(' ').toLowerCase().includes(q));
 $('count').textContent=filtered.length+' '+(filtered.length===1?'app':'apps');
 $('apps').replaceChildren(...(filtered.length?filtered.map(card):[node('p','empty',apps.length?'No matching apps. Try a different search or category.':'No apps published yet.')]));
}
function filters(){const cats=['All',...new Set(apps.map(a=>a.category).filter(c=>c!=='All'))];$('filters').replaceChildren(...cats.map(c=>{const b=node('button','filter',c);b.type='button';b.setAttribute('aria-pressed',String(c===category));b.addEventListener('click',()=>{category=c;for(const x of $('filters').children)x.setAttribute('aria-pressed',String(x===b));render();});return b;}));}
const systemTheme=matchMedia('(prefers-color-scheme: dark)');
const isDark=()=>document.documentElement.dataset.theme==='dark'||(!document.documentElement.dataset.theme&&systemTheme.matches);
function themeLabel(){const dark=isDark();$('theme').textContent=dark?'☀':'☾';$('theme').setAttribute('aria-label','Switch to '+(dark?'light':'dark')+' theme');}
$('theme').addEventListener('click',()=>{const t=isDark()?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('fzm-theme',t);}catch{}themeLabel();});systemTheme.addEventListener('change',themeLabel);themeLabel();
$('search').addEventListener('input',e=>{query=e.target.value;render();});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)&&!document.activeElement.isContentEditable){e.preventDefault();$('search').focus();}});
$('year').textContent=new Date().getFullYear();
(async()=>{try{const response=await fetch('./apps.json');if(!response.ok)throw new Error('HTTP '+response.status);const data=await response.json();if(!Array.isArray(data))throw new Error('Expected an array');apps=data.filter(a=>a&&typeof a.name==='string'&&a.name.trim()).map(a=>({...a,category:typeof a.category==='string'&&a.category.trim()?a.category:'Other'}));filters();render();}catch(e){$('apps').replaceChildren(node('p','empty','Could not load the app directory. Please refresh to try again.'));console.error(e);}finally{$('apps').setAttribute('aria-busy','false');}})();
