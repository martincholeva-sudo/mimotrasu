'use strict';
addEventListener('message',e=>{const frame=document.getElementById('nextFrame');if(e.origin!=='https://moje.mimotrasu.cz'||e.source!==frame.contentWindow||e.data?.channel!=='mimo-day-calendar')return;const h=Number(e.data.height);if(Number.isFinite(h)&&h>0)frame.style.height=Math.max(180,Math.min(h+12,4000))+'px';});

function sameTab(){document.querySelectorAll('a[target="_blank"]').forEach(a=>a.target='_self');document.querySelectorAll('form[target="_blank"]').forEach(f=>f.target='_self');}sameTab();new MutationObserver(sameTab).observe(document.body,{childList:true,subtree:true});
