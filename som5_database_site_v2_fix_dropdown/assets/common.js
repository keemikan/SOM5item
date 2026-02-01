
function $(sel){return document.querySelector(sel)}
function esc(s){return (s??"").toString().replace(/[&<>"']/g,m=>({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;" }[m]))}
function param(name){const u=new URL(location.href);return u.searchParams.get(name)}
function uniq(arr,keyFn){const m=new Map();for(const x of arr){const k=keyFn(x); if(!m.has(k)) m.set(k,x)} return [...m.values()]}
function fmtChance(ch){ if(ch===null||ch===undefined||Number.isNaN(ch)) return ""; 
  const v=Number(ch);
  if(v<=0) return "0%";
  if(v<1) return (v*100).toFixed(v*100<1?2:1)+"%";
  return v.toFixed(2);
}
