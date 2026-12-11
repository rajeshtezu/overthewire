import"./disclose-version.Cvhu1og4.js";import{$ as e,B as t,D as n,F as r,H as i,K as a,M as o,N as s,R as c,T as l,V as u,W as d,X as f,Y as p,Z as m,et as h,f as g,g as _,h as v,i as y,k as b,q as x,v as S,z as C}from"./client.CTudbBld.js";var w=b(`<button type="button"> </button>`),T=b(`<tr><td class="svelte-1fbsj08"></td><td class="m nw svelte-1fbsj08"> </td><td class="m svelte-1fbsj08"> </td><td class="m svelte-1fbsj08"> </td></tr>`),E=b(`<table class="svelte-1fbsj08"><thead><tr><th class="svelte-1fbsj08">#</th><th class="svelte-1fbsj08">type</th><th class="svelte-1fbsj08">data</th><th class="svelte-1fbsj08">id</th></tr></thead><tbody></tbody></table>`),D=b(`<li> </li>`),O=b(`<ul class="notes svelte-1fbsj08"></ul>`),k=b(`<div class="ep svelte-1fbsj08"><div class="presets no-print svelte-1fbsj08" role="group" aria-label="Examples"></div> <label class="lbl svelte-1fbsj08" for="es-input">The stream (edit me; each line ends with a newline)</label> <textarea id="es-input" rows="7" spellcheck="false" class="svelte-1fbsj08"></textarea> <div class="res" aria-live="polite"><p class="cap svelte-1fbsj08"> </p> <!> <!> <p class="foot svelte-1fbsj08">Last event ID (sent as <code>Last-Event-ID</code> on reconnect): <code> </code>. Reconnection delay: <code> </code>.</p></div></div>`);function A(o,b){m(b,!0);let A=[{label:`Two simple events`,text:`data: hello

data: world

`},{label:`Multi-line data`,text:`data: first line
data: second line

data:no space after the colon

data:  two spaces: only one is removed

`},{label:`Named events and ids`,text:`event: price
id: 41
data: {"sym":"ACME","px":12.5}

id: 42
data: no event field, so the type is "message"

data: no id field: lastEventId stays 42

`},{label:`Comments and retry`,text:`: a comment. Servers send these as keep-alives

retry: 10000

foo: an unknown field is ignored
data: if the connection drops, wait 10 s

`},{label:`Forgot the blank line`,text:`data: one
data: two
event: update
`}],j=x(t(A[0].text)),M=p(()=>{let e=[],t=[],n=``,r=``,i=``,a=``,o=null,s=u(j).replace(/^﻿/,``).split(/\r\n|\r|\n/),c=s.pop()??``;return s.forEach((s,c)=>{let l=`Line ${c+1}`;if(s===``){if(a=i,n===``){r&&t.push(`${l}: blank line with no data. Nothing dispatched; the event type is reset.`),r=``;return}e.push({type:r||`message`,data:n.slice(0,-1),id:a}),n=``,r=``;return}if(s.startsWith(`:`)){t.push(`${l}: comment, ignored.`);return}let u=s.indexOf(`:`),d=u===-1?s:s.slice(0,u),f=u===-1?``:s.slice(u+1);f.startsWith(` `)&&(f=f.slice(1)),d===`event`?r=f:d===`data`?n+=f+`
`:d===`id`?f.includes(`\0`)||(i=f):d===`retry`?/^[0-9]+$/.test(f)?(o=Number(f),t.push(`${l}: reconnection delay set to ${o} ms.`)):t.push(`${l}: retry value is not all digits, ignored.`):t.push(`${l}: unknown field “${d}”, ignored.`)}),(n!==``||r!==``||c!==``)&&t.push(`The text ends without a blank line, so the last event is still waiting. If the stream closed here, it would be thrown away.`),{events:e,notes:t,retry:o,lastId:a}});var N=k(),P=r(N);v(P,21,()=>A,_,(e,t)=>{var r=w();let i;var o=c(r,!0);d(()=>{i=g(r,1,`svelte-1fbsj08`,null,i,{on:u(j)===u(t).text}),l(o,u(t).label)}),s(`click`,r,()=>a(j,u(t).text,!0)),n(e,r)}),h(P);var F=C(P,4);i(F);var I=C(F,2),L=r(I),R=c(L),z=C(L,2),B=e=>{var t=E(),i=C(r(t));v(i,21,()=>u(M).events,_,(e,t,i)=>{var a=T(),o=r(a);o.textContent=i+1;var s=C(o),f=c(s,!0),p=C(s),m=c(p),g=C(p),_=c(g,!0);h(a),d(e=>{l(f,u(t).type),l(m,`“${e??``}”`),l(_,u(t).id===``?`""`:u(t).id)},[()=>u(t).data.replace(/\n/g,`\\n`)]),n(e,a)}),h(i),h(t),n(e,t)};S(z,e=>{u(M).events.length&&e(B)});var V=C(z,2),H=e=>{var t=O();v(t,21,()=>u(M).notes,_,(e,t)=>{var r=D(),i=c(r,!0);d(()=>l(i,u(t))),n(e,r)}),h(t),n(e,t)};S(V,e=>{u(M).notes.length&&e(H)});var U=C(V,2),W=C(r(U),3),G=c(W,!0),K=C(W,2),q=c(K,!0);e(),h(U),h(I),h(N),d(()=>{l(R,`${u(M).events.length??``} event${u(M).events.length===1?``:`s`} dispatched`),l(G,u(M).lastId===``?`(none)`:u(M).lastId),l(q,u(M).retry===null?`browser default`:`${u(M).retry} ms`)}),y(F,()=>u(j),e=>a(j,e)),n(o,N),f()}o([`click`]);export{A as default};