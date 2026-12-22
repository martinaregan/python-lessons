const $=i=>document.getElementById(i),KEY="py-trainer-v1";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const el=(tag,cls,html="")=>{const e=document.createElement(tag);if(cls)e.className=cls;e.innerHTML=html;return e};

// ---------- Saving. S[key]={v:value,t:time}. The newest wins when two devices meet.
let S={};try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const val=k=>S[k]?.v;
const merge=o=>{let c=false;for(const k in o||{})if(o[k]&&(!S[k]||o[k].t>S[k].t)){S[k]=o[k];c=true}return c};
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch{return false}};
// Progress goes to python-lessons.json in the private life-hub-data repo, with the same access key as the other apps.
const FILE="python-lessons.json",say=t=>$("sync").textContent=t;
let GH=null,timer,busy=false,again=false,dirty=false;try{GH=JSON.parse(localStorage.getItem("lh-gh"))}catch{}
const enc=s=>{let b="";for(const c of new TextEncoder().encode(s))b+=String.fromCharCode(c);return btoa(b)};
const dec=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,"")),c=>c.charCodeAt(0)));
const api=(path,o={})=>fetch("https://api.github.com/repos/"+GH.repo+path,{cache:"no-store",...o,headers:{Authorization:"Bearer "+GH.token,Accept:"application/vnd.github+json"}});
async function ghGet(){const r=await api("/contents/"+FILE);if(r.status==404)return null;if(!r.ok)throw r.status;const j=await r.json();return{sha:j.sha,s:JSON.parse(dec(j.content)).s}}
const trouble=e=>e===401||e===403||e===404?"Your access key isn't working. Progress is saved on this device only.":navigator.onLine===false?"You're offline. Saved on this device, and it'll go to GitHub later.":"Couldn't save to GitHub. Saved on this device, and it'll try again next time.";
async function push(){
  if(!GH)return;clearTimeout(timer);if(busy){again=true;return}busy=true;
  for(let n=0;n<3;n++){try{
    const cur=await ghGet();if(cur)merge(cur.s);local();dirty=false;
    const r=await api("/contents/"+FILE,{method:"PUT",body:JSON.stringify({message:"Python progress",content:enc(JSON.stringify({v:1,s:S},null,1)),...(cur&&{sha:cur.sha})})});
    if(r.status==409||r.status==422){dirty=true;if(n==2)throw r.status;continue}if(!r.ok)throw r.status;
    say("Progress saved to GitHub.");break}catch(e){dirty=true;say(trouble(e));break}}
  busy=false;if(again){again=false;push()}
}
// Finished exercises save after a few seconds. Half-typed code waits until you leave the app, so GitHub isn't flooded.
function put(k,v){S[k]={v,t:Date.now()};local();dirty=true;if(!k.startsWith("d-")){clearTimeout(timer);timer=setTimeout(push,3000)}}
addEventListener("visibilitychange",()=>{if(document.hidden&&dirty)push()});addEventListener("online",()=>{if(dirty)push()});

// ---------- Running Python (Skulpt, which runs Python in the browser)
for(const n in FILES){const p=document.createElement("pre");p.id=n;p.textContent=FILES[n];$("files").append(p)}
let engine;
const load=()=>engine??=(async()=>{for(const s of ["skulpt.min.js","skulpt-stdlib.js"])await new Promise((ok,no)=>{const e=document.createElement("script");e.src=s;e.onload=ok;e.onerror=no;document.body.append(e)})})().catch(e=>{engine=null;throw e});
let runs=0;
// ask: a list of typed answers, or a function that shows a box and waits
async function run(code,ask,onOut){
  await load();const me=++runs;let out="",left=Array.isArray(ask)?[...ask]:null;
  const add=t=>{if(me!==runs)return;out+=t;if(out.length>6000)throw new Error("TOO_MUCH");onOut&&onOut(out)};
  Sk.configure({output:add,__future__:Sk.python3,execLimit:4000,inputfunTakesPrompt:true,
    read:f=>{const b=Sk.builtinFiles?.files[f];if(b===undefined)throw"File not found: '"+f+"'";return b},
    inputfun:p=>{if(left)return left.length?left.shift():"";if(!ask)return"";add(p||"");return ask(p).then(v=>{Sk.execStart=Date.now();add(v+"\n");return v})}});
  Sk.execStart=Date.now();
  try{await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody("main",false,code,true));return{out}}
  catch(e){return{out,err:explain(e,code)}}
}
function lint(code){ // finds the usual slips, for when Python only says "bad input"
  const L=code.split("\n");
  for(let i=0;i<L.length;i++){
    const s=L[i].replace(/"[^"]*"|'[^']*'/g,'""').replace(/#.*/,"").trimEnd(),t=s.trim(),n=i+1;if(!t)continue;
    if(/["']/.test(s.replace(/""/g,"")))return[n,"A quote is missing. Text needs one at the start and one at the end."];
    const o=(t.match(/[([{]/g)||[]).length,c=(t.match(/[)\]}]/g)||[]).length;
    if(/^else\s*if\b/.test(t))return[n,"Python uses elif, not else if."];
    if(/^else\b/.test(t)&&t.slice(4).split(":")[0].trim())return[n,"else never has a question. It's only else and a colon."];
    if(/^(if|elif|while|for|def|class|else|try|except|with)\b/.test(t)){
      if(o==c&&!/:/.test(t.replace(/\[[^\]]*\]|\{[^}]*\}/g,"")))return[n,"This line needs a colon : at the end."];
      if(/^(if|elif|while)\b/.test(t)&&/[^=!<>]=[^=]/.test(t.replace(/\([^)]*\)/g,"")))return[n,"One = stores a value. To ask if two things are the same, use ==."];
      if(/\b(and|or)\s*(<|>|==|!=)/.test(t))return[n,"Each side of and / or needs a full question, like n > 1 and n < 9."];
      if(/:$/.test(t)){let j=i+1;while(j<L.length&&!L[j].trim())j++;const ind=x=>x.match(/^ */)[0].length;
        if(j>=L.length||ind(L[j])<=ind(L[i]))return[Math.min(j,L.length-1)+1,"The line under a colon needs an indent. Tap in front of it, then tap indent."]}
    }
    if(o>c&&!/[,([{]$/.test(t))return[n,"A bracket is opened but never closed."];
    if(c>o&&!/^[)\]}]/.test(t))return[n,"There's a closing bracket too many."];
  }
  return null;
}
function explain(e,code){
  if(/TOO_MUCH/.test(String(e?.message||e?.toString?.())))return{t:"That printed far too much, so I stopped it. The loop probably never ends.",raw:""};
  const type=e?.tp$name||e?.constructor?.name||"Error";let raw=String(e?.toString?.()||e),line=e?.traceback?.[0]?.lineno;
  const m=raw.replace(/ on line \d+$/,"");line??=+(raw.match(/on line (\d+)/)||[])[1]||null;let t,q=(m.match(/'([^']+)'/)||[])[1];
  if(/TimeLimit|exceeded run time/i.test(raw))t="This ran for too long, so I stopped it. The loop probably never ends. Check that something inside it changes.",line=null,raw="";
  else if(/Syntax|Indentation|Tab|Token/.test(type)||/bad input|bad token/.test(raw)){const l=lint(code);
    if(l){line=l[0];t=l[1]}else t=/ndent/.test(raw)?"The spaces at the start of this line don't match the lines around it.":"Python can't read this line, or the one just above it. Look for a missing colon, quote or bracket."}
  else if(type=="NameError")t=`Python doesn't know what ${q||"that"} is. Check the spelling and capitals, make it before you use it, or add quotes if it's meant to be text.`;
  else if(type=="UnboundLocalError")t=`${q||"That"} is used before it has a value.`;
  else if(type=="TypeError")t=/argument/.test(m)?"The function got the wrong number of things in its brackets. For a method, check it has self.":/unsupported operand|concatenate|must be str/.test(m)?"You're mixing text and a number. Use int() to make text a number, or an f-string to join them.":/not callable/.test(m)?"You've put brackets after something that isn't a function.":"Two things here are the wrong type for each other.";
  else if(type=="ValueError")t=/int\(\)|literal/.test(m)?"int() was given something that isn't a whole number.":/unpack/.test(m)?"The number of names on the left doesn't match the number of things on the right.":"The value is the right type but doesn't work here.";
  else if(type=="IndexError")t="There's nothing at that position in the list. Counting starts at 0, so the last one is one less than the length.";
  else if(type=="KeyError")t="That key isn't in the dictionary. Check the spelling and capitals.";
  else if(type=="AttributeError")t="That thing doesn't have what comes after the dot. Check the spelling, and that it was saved with self.";
  else if(type=="ZeroDivisionError")t="You can't divide by 0.";
  else if(/IOError|FileNotFound|OSError/.test(type))t="There's no file with that name in here. You've got "+Object.keys(FILES).join(" and ")+".";
  else if(/Import|Module/.test(type))t="That module isn't in this app. It might still work in Python on your computer.";
  else t="Something went wrong here.";
  return{t,line,raw:raw&&m};
}
const errBox=r=>`<div class="msg bad"><p>${r.line?`<b>Line ${r.line}.</b> `:""}${esc(r.t)}</p>${r.raw?`<p class="small">What Python says: ${esc(r.raw)}</p>`:""}</div>`;

// ---------- Code box
const KEYS=[["indent","    "],[":",":"],["\"","\""],["(","("],[")",")"],["=","="],["_","_"],["[","["],["]","]"],["<","<"],[">",">"],["+","+"],["-","-"],["*","*"],["{","{"],["}","}"],["#","#"],["'","'"],["%","%"]];
function editor(id,text,label,save){
  const box=el("div","",`<div class="ed"><pre aria-hidden="true"></pre><textarea id="${id}" aria-label="${esc(label)}" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" inputmode="text"></textarea></div><div class="ks" role="group" aria-label="Quick keys">${KEYS.map((k,i)=>`<button type="button" data-k="${i}">${esc(k[0])}</button>`).join("")}</div>`);
  const a=box.querySelector("textarea"),g=box.querySelector("pre");
  const size=()=>{const n=Math.max(a.value.split("\n").length,3);g.textContent=Array.from({length:n},(_,i)=>i+1).join("\n");a.style.height=n*24+40+"px"};
  const ins=t=>{a.setRangeText(t,a.selectionStart,a.selectionEnd,"end");changed()};
  const changed=()=>{const v=a.value.replace(/[“”„]/g,'"').replace(/[‘’]/g,"'").replace(/\u00a0/g," ").replace(/—/g,"--").replace(/\t/g,"    ");if(v!==a.value){const p=a.selectionStart+v.length-a.value.length;a.value=v;a.setSelectionRange(p,p)}size();save&&save(a.value)};
  a.addEventListener("input",changed);
  a.addEventListener("beforeinput",e=>{
    const p=a.selectionStart,before=a.value.slice(0,p).split("\n").pop();
    if(e.inputType=="insertLineBreak"||e.inputType=="insertParagraph"){e.preventDefault();ins("\n"+before.match(/^ */)[0]+(/:\s*$/.test(before)?"    ":""))}
    else if(e.inputType=="deleteContentBackward"&&p==a.selectionEnd&&before&&/^ +$/.test(before)&&before.length%4==0){e.preventDefault();a.setRangeText("",p-4,p,"end");changed()}
  });
  box.querySelector(".ks").addEventListener("pointerdown",e=>{if(e.pointerType=="mouse")e.preventDefault()});
  box.querySelector(".ks").addEventListener("click",e=>{const b=e.target.closest("button");if(b){a.focus({preventScroll:true});ins(KEYS[b.dataset.k][1])}});
  a.value=text;size();
  return{box,get:()=>a.value,set:v=>{a.value=v;changed()}};
}
function showOut(box){ // returns helpers that draw output, plus a box for input()
  box.innerHTML="";const w=el("div","out",`<p class="small">Output</p><pre></pre>`),p=w.querySelector("pre");box.append(w);
  return{on:t=>p.textContent=t,ask:()=>new Promise(ok=>{const f=el("form","ask",`<input id="typed" aria-label="Type your answer" autocapitalize="off" autocomplete="off" autocorrect="off"><button class="go">Enter</button>`);w.append(f);const i=f.querySelector("input");i.focus();f.onsubmit=e=>{e.preventDefault();f.remove();ok(i.value)}})};
}
async function tryRun(btn,box,code,done){
  const old=btn.textContent;btn.disabled=true;btn.textContent=window.Sk?"Running":"Loading Python";
  try{const o=showOut(box);const r=await run(code,o.ask,o.on);if(!r.out&&!r.err)o.on("(nothing printed)");if(r.err)box.insertAdjacentHTML("beforeend",errBox(r.err));done&&done(r)}
  catch{box.innerHTML=`<div class="msg bad"><p>Python didn't load. Check your connection and tap it again.</p></div>`}
  btn.disabled=false;btn.textContent=old;
}

// ---------- Exercises
const norm=s=>s.replace(/[ \t]+$/gm,"").trim();
async function check(x,code){
  const r=await run(code,x.in||[]);if(r.err)return{ok:false,err:r.err,out:r.out};
  if(norm(r.out)!==norm(x.out))return{ok:false,out:r.out};
  const bare=code.replace(/#.*/g,"");
  for(const[re,m]of x.must||[])if(!re.test(bare))return{ok:false,out:r.out,say:"It prints the right thing. "+m};
  if(x.alt&&code.includes(x.alt[0])){const b=await run(code.replace(x.alt[0],x.alt[1]),x.in||[]);
    if(b.err||norm(b.out)!==norm(x.alt[2]))return{ok:false,out:r.out,say:`It works for this one. But when I changed ${x.alt[0]} to ${x.alt[1]}, it should have printed ${x.alt[2]?`"${x.alt[2].replace(/\n/g,", ")}"`:"nothing"} and ${b.err?"it crashed":b.out.trim()?`it printed "${b.out.trim().replace(/\n/g,", ")}"`:"it printed nothing"}.`}}
  return{ok:true,out:r.out};
}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function exercise(host,id,x,done){
  const q=el("div","q",`<h3>${esc(x.q)}</h3>`);host.append(q);
  const finish=ok=>{put(id,ok?1:0);done&&done()};
  if(x.k=="pick"){
    q.insertAdjacentHTML("beforeend",`<pre>${esc(x.code)}</pre>`+shuffle([0,1,2]).map(i=>`<button class="op" data-i="${i}">${esc(x.o[i])}</button>`).join("")+`<div role="status"></div>`);
    q.onclick=e=>{const b=e.target.closest(".op");if(!b||b.disabled)return;const ok=b.dataset.i=="0";q.querySelectorAll(".op").forEach(o=>{o.disabled=true;if(o.dataset.i=="0")o.classList.add("r")});if(!ok)b.classList.add("x");q.lastElementChild.innerHTML=`<div class="msg ${ok?"good":"bad"}"><p><b>${ok?"Right.":"Not quite."}</b>${ok?"":" "+esc(x.why)}</p></div>`;if(!ok)replay(q.lastElementChild,id);finish(ok)};
  }else if(x.k=="order"){
    let mix=shuffle(x.lines.map((_,i)=>i));if(mix.every((v,i)=>v==i))mix.reverse();
    let put_=[],missed=false,over=false;const box=el("div");q.append(box);
    const draw=(msg="")=>{box.innerHTML=`<div class="slot">${put_.length?put_.map(i=>`<button class="op ln" data-out="${i}" ${over?"disabled":""}>${esc(x.lines[i])}</button>`).join(""):`<p class="small">Tap the lines in order. Tap again to undo.</p>`}</div>${mix.filter(i=>!put_.includes(i)).map(i=>`<button class="op ln" data-in="${i}">${esc(x.lines[i])}</button>`).join("")}<div role="status">${msg}</div>`};
    box.onclick=async e=>{const b=e.target.closest("button");if(!b||over)return;
      if(b.dataset.in){put_.push(+b.dataset.in)}else put_=put_.filter(i=>i!=b.dataset.out);
      if(put_.length<x.lines.length)return draw();
      draw(`<p class="small">Running it</p>`);
      try{const want=await run(x.lines.join("\n"),[]),got=await run(put_.map(i=>x.lines[i]).join("\n"),[]);
        if(!got.err&&got.out===want.out){over=true;draw(`<div class="msg good"><p><b>That works.</b> It prints ${esc(norm(got.out).replace(/\n/g,", "))}.</p></div>`);replay(box,id);finish(!missed)}
        else{missed=true;draw(got.err?errBox({...got.err,raw:""})+`<p class="small">Tap a line up top to take it back.</p>`:`<div class="msg bad"><p>It runs, but prints ${esc(norm(got.out).replace(/\n/g,", ")||"nothing")}. Tap a line up top to take it back.</p></div>`)}
      }catch{draw(`<div class="msg bad"><p>Python didn't load. Check your connection, then take a line back and try again.</p></div>`)}
    };draw();
  }else{
    const dk="d-"+id,ed=editor("code-"+id,val(dk)??x.start,x.q,v=>put(dk,v)),bar=el("div","bar",`<button class="go">Check it</button><button class="alt">Hint</button><button class="alt">Start again</button>`),res=el("div");res.setAttribute("role","status");
    q.append(ed.box,bar,res);const[c,h,s]=bar.children;let seen=false,fails=0;
    c.onclick=async()=>{const t=c.textContent;c.disabled=true;c.textContent=window.Sk?"Checking":"Loading Python";
      try{const r=await check(x,ed.get());
        res.innerHTML=(r.out||r.ok?`<div class="out"><p class="small">Your output</p><pre>${esc(r.out)}</pre></div>`:"")+(r.ok?`<div class="msg good"><p><b>${seen?"That works now.":"That works."}</b>${seen?" I'll bring this one back later, since you looked at the answer.":""}</p></div>`:r.err?errBox(r.err):`<div class="msg bad"><p>${r.say?esc(r.say):`It runs, but it should print:</p><pre>${esc(x.out)}</pre><p>${r.out?"":"Yours printed nothing."}`}</p></div>`);
        if(r.ok)finish(!seen);else if(++fails>=2&&!seen){const b=el("button","alt","Show me an answer");b.onclick=()=>{seen=true;finish(false);b.replaceWith(el("div","",`<p class="small">One way to do it. Type it in yourself, as that's what makes it stick.</p><pre>${esc(x.sol)}</pre>`))};res.append(b)}
      }catch{res.innerHTML=`<div class="msg bad"><p>Python didn't load. Check your connection and tap it again.</p></div>`}
      c.disabled=false;c.textContent=t};
    h.onclick=()=>res.innerHTML=`<div class="msg bad"><p>${esc(x.hint)}</p></div>`;
    s.onclick=()=>{ed.set(x.start);res.innerHTML=""};
  }
}

// ---------- Watching code run, one line at a time. The steps come from traces.js
function watch(host,id,end){
  const[code,steps]=TRACES[id],L=code.split("\n");let n=0;
  const w=el("div","wt",`<div class="cl">${L.map(l=>`<div${l?"":" class=\"e\""}>${esc(l)||" "}</div>`).join("")}</div><p class="cap" role="status"></p><div class="bar two"><button class="alt">Back</button><button class="go"></button></div><div class="bx"></div><div class="scr"><p class="small">Screen</p><pre></pre></div>`);
  const[cl,cap,bar,bx,scr]=w.children,[b,f]=bar.children;
  const draw=()=>{const s=steps[n],was=new Map(n?steps[n-1].v:[]),same=(steps[n-1]?.f||"")==(s.f||""),lastOut=n?steps[n-1].o:"";
    [...cl.children].forEach((d,i)=>d.classList.toggle("on",i==s.l-1));cap.textContent=s.c;
    bx.innerHTML=(s.f?`<p class="small">Inside ${esc(s.f)}</p>`:"")+s.v.map(([k,v])=>`<div class="${same&&was.get(k)===v?"":"new"}"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("");
    scr.lastElementChild.innerHTML=esc(lastOut)+(s.o!==lastOut?`<mark>${esc(s.o.slice(lastOut.length))}</mark>`:"");
    b.disabled=!n;const over=n==steps.length-1;f.textContent=over?(end?"My turn":"Watch again"):"Next line"};
  b.onclick=()=>{n--;draw()};f.onclick=()=>{if(n<steps.length-1)n++;else if(end)return end();else n=0;draw()};
  host.append(w);draw();
}
function replay(host,id){ // a button that opens the player under an answer
  const k=id.slice(2);if(!TRACES[k])return;const b=el("button","alt","Watch it run");b.onclick=e=>{e.stopPropagation();const d=el("div");b.replaceWith(d);watch(d,k)};host.append(b);
}

// ---------- Fill the gaps: the answer to a "write" exercise with a few pieces missing
const TOK=/f"[^"]*"|"[^"]*"|\w+|[=!<>+*\/-]=|\/\/|[^\s\w]/g,SWAP={"*":"+",">":"<","<":">","==":"=","!=":"==",">=":"<=","<=":">=",and:"or",or:"and",append:"add",elif:"else",return:"print",range:"len",len:"range",for:"if",while:"if",if:"for",def:"for",int:"input",input:"print",split:"strip",lower:"upper",replace:"split"};
const RANK=[/^\*$/,/^(==|!=|>=|<=|<|>|and|or|not)$/,/^(append|len|range|def|return|elif|while|input|int|split|replace|items|get|try|except|open|strip|lower)$/,/^(for|if|else)$/,/^(f?".*"|\d+)$/,/^(?!print$|in$|with$|as$|self$)[a-z]\w*$/i];
function gapsOf(x){
  const had=x.start.split("\n").map(s=>s.trim()),out=[];let at=0;
  for(const line of x.sol.split("\n")){
    if(line.trim()&&!had.includes(line.trim())&&out.length<4){
      const t=[...line.matchAll(TOK)];let hit;for(const re of RANK)if(hit=t.find(m=>re.test(m[0])&&!out.some(o=>o.w==m[0]))||t.find(m=>re.test(m[0])))break;
      if(hit)out.push({i:at+hit.index,w:hit[0]})}
    at+=line.length+1}
  return out;
}
function gaps(host,x,done){
  const G=gapsOf(x),extra=[...new Set(G.map(g=>g.w.startsWith('f"')?g.w.slice(1):SWAP[g.w]).filter(w=>w&&!G.some(g=>g.w==w)))].slice(0,2),tiles=shuffle([...G.map(g=>g.w),...extra]),fill=G.map(()=>null);let over=false;
  const q=el("div","q",`<h3>${esc(x.q)}</h3><div></div>`),box=q.lastElementChild;host.append(q);
  const code=()=>{let s="",p=0;G.forEach((g,i)=>{s+=x.sol.slice(p,g.i)+(fill[i]==null?"":tiles[fill[i]]);p=g.i+g.w.length});return s+x.sol.slice(p)};
  const draw=(msg="")=>{let s="",p=0;const now=fill.indexOf(null);G.forEach((g,i)=>{s+=esc(x.sol.slice(p,g.i))+`<button class="gap ${i==now?"now":""}" data-g="${i}" aria-label="Gap ${i+1}${fill[i]==null?", empty":", "+esc(tiles[fill[i]])}" ${over?"disabled":""}>${fill[i]==null?"&nbsp;":esc(tiles[fill[i]])}</button>`;p=g.i+g.w.length});
    box.innerHTML=`<pre class="gp">${s+esc(x.sol.slice(p))}</pre>${over?"":`<div class="tl">${tiles.map((t,i)=>`<button class="op ln" data-t="${i}" ${fill.includes(i)?"disabled":""}>${esc(t)}</button>`).join("")}</div>`}<div role="status">${msg}</div>`};
  box.onclick=async e=>{const b=e.target.closest("[data-g],[data-t]");if(!b||over)return;
    if(b.dataset.g)fill[b.dataset.g]=null;else{const i=fill.indexOf(null);if(i<0)return;fill[i]=+b.dataset.t}
    draw();if(fill.includes(null))return;
    try{const c=code(),r=await check(x,c);if(c!==code()||fill.includes(null))return;
      if(r.ok){over=true;draw(`<div class="msg good"><p><b>That works.</b></p></div>`);done()}
      else draw(`<div class="msg bad"><p>${r.err?esc(r.err.t):"It runs, but it isn't right yet."} Tap a gap to change it.</p></div>`)
    }catch{draw(`<div class="msg bad"><p>Python didn't load. Check your connection, then tap a gap and try again.</p></div>`)}};
  draw();
}

// ---------- Pages
const exId=(l,i)=>"x-"+l.id+"-"+i,doneL=l=>l.ex.every((_,i)=>val(exId(l,i))!=null),nextL=()=>LESSONS.find(l=>!doneL(l));
const wrong=()=>LESSONS.flatMap(l=>l.ex.map((x,i)=>[exId(l,i),x])).filter(x=>val(x[0])===0);
const reach=()=>Math.max(1,(nextL()||LESSONS.at(-1)).u);
function hero(){
  const n=nextL(),d=LESSONS.filter(doneL).length;$("next").textContent=n?(d?"Next: "+n.t:"Start lesson 1"):"Open the code box";$("next").href=n?"#lesson-"+n.id:"#play";
  $("line").textContent=d?`${d} of ${LESSONS.length} lessons done.`:`${LESSONS.length} short lessons with real code. The snake grows as you go.`;
  const T=$("track"),len=T.getTotalLength(),L=len*(.1+.86*d/LESSONS.length),p=T.getPointAtLength(L),b=T.getPointAtLength(L-2);
  for(const i of ["shade","body","spots"])$(i).setAttribute("d",T.getAttribute("d"));
  $("shade").setAttribute("stroke-dasharray",`${L} ${len+99}`);$("body").setAttribute("stroke-dasharray",`${L} ${len+99}`);
  let s="",at=0;while(at+30<L){s+="1 27 ";at+=28}$("spots").setAttribute("stroke-dasharray",s+`0 ${len+99}`);
  const deg=Math.atan2(p.y-b.y,p.x-b.x)*180/Math.PI;$("head").setAttribute("transform",`translate(${p.x} ${p.y}) rotate(${deg})`);
}
function runnable(host,code,id){ // an example you can run and change
  const ed=editor(id,code,"Example code, change it if you like"),bar=el("div","bar",`<button class="go">Run</button><button class="alt">Put it back</button>`),res=el("div");res.setAttribute("role","status");
  host.append(ed.box,bar,res);bar.children[0].onclick=()=>tryRun(bar.children[0],res,ed.get());bar.children[1].onclick=()=>{ed.set(code);res.innerHTML=""};
}
const V={
learn(m){
  const w=wrong(),n=nextL();
  m.innerHTML=(w.length?`<h2>Try again</h2><p>${w.length} exercise${w.length>1?"s":""} to go over.</p><p><a class="alt" href="#review">Go over them</a></p>`:"")+`<h2>Lessons</h2>`+UNITS.map((u,i)=>{const L=LESSONS.filter(l=>l.u==i);return`<details ${n&&n.u==i?"open":""}><summary>${u}<span>${L.filter(doneL).length} of ${L.length}</span></summary>${L.map(l=>`<a class="row" href="#lesson-${l.id}">${l.t}<em class="${doneL(l)?"y":""}">${doneL(l)?"Done":"5 min"}</em></a>`).join("")}</details>`}).join("")+`<p class="small">Nothing's locked, so skip ahead if you know something already.</p>`;
},
lesson(m,id){ // one card on screen at a time
  const l=LESSONS.find(x=>x.id==id);if(!l)return V.learn(m);
  const cards=[{n:"Watch"}];l.ex.forEach((x,i)=>{if(x.k=="write")cards.push({n:"Fill",x,i,gap:1});cards.push({n:{pick:"Guess",order:"Order",fix:"Fix",write:"Type"}[x.k],x,i})});
  const got=c=>c.x&&val(exId(l,c.i))!=null;
  m.innerHTML=`<p class="small"><a href="#learn">All lessons</a></p><h1>${l.t}</h1><div class="st" role="group" aria-label="Steps in this lesson"></div><div id="qs"></div><div class="bar" id="end"></div>`;
  const st=m.querySelector(".st"),qs=$("qs"),end=$("end");let at=0;
  const ticks=()=>st.innerHTML=cards.map((c,i)=>`<button data-c="${i}" class="${i==at?"on":got(c)?"y":""}" ${i==at?'aria-current="step"':""}>${c.n}</button>`).join("");
  const nextB=()=>{ticks();const n=LESSONS[LESSONS.indexOf(l)+1],last=at==cards.length-1;
    end.innerHTML=last?(n?`<a class="go" href="#lesson-${n.id}">Next: ${n.t}</a>`:`<a class="go" href="#learn">All lessons</a>`):`<button class="go">Next</button>`;
    if(!last)end.firstChild.onclick=()=>go(at+1);end.scrollIntoView({block:"nearest"})};
  const go=i=>{at=i;const c=cards[i];runs++;qs.innerHTML=end.innerHTML="";ticks();scrollTo(0,0);
    if(!c.x){
      qs.append(el("p","big",l.s));watch(qs,l.id,()=>go(1));
      const d=el("details","",`<summary>Explain it in words</summary>${l.text}`),r=el("details","",`<summary>Change the code</summary>`);qs.append(d,r);
      r.addEventListener("toggle",()=>{if(r.open&&!r.dataset.d){r.dataset.d=1;runnable(r,l.eg,"eg-"+l.id)}});
    }else if(c.gap)gaps(qs,c.x,nextB);
    else{const k=exId(l,c.i);exercise(qs,k,c.x,nextB);
      if(c.x.k!="pick"&&!got(c)){const s=el("button","alt","Skip for now");s.onclick=()=>{put(k,0);if(at<cards.length-1)go(at+1);else nextB()};end.append(s)}}
  };
  st.onclick=e=>{const b=e.target.closest("button");if(b)go(+b.dataset.c)};
  const first=cards.findIndex(c=>c.x&&!got(c)&&!c.gap),any=cards.some(got);go(any&&first>0?(cards[first-1].gap?first-1:first):0);
},
review(m){const w=wrong().slice(0,6);m.innerHTML=`<h1>${w.length?"Try these again":"Nothing to go over"}</h1><div id="qs"></div><p><a class="alt" href="#learn">All lessons</a></p>`;w.forEach(([id,x])=>exercise($("qs"),id,x))},
games(m){
  const b=k=>val(k)!=null?`Best ${val(k)} of 6`:"Not played";
  m.innerHTML=`<h1>Games</h1><p>Six goes each. They use what you've covered so far.</p><a class="row" href="#bugs"><span><b>Bug hunt</b><br><span class="small">Tap the line that's broken</span></span><em>${b("g-bugs")}</em></a><a class="row" href="#guess"><span><b>Be the computer</b><br><span class="small">Work out what it prints. The numbers change every time</span></span><em>${b("g-guess")}</em></a>`;
},
bugs(m){
  const set=shuffle(BUGS.filter(b=>b[0]<=reach())).slice(0,6);let n=0,score=0;
  const step=()=>{if(n>=set.length)return over(m,"bugs",score,set.length);const[,code,bad,why]=set[n];
    m.innerHTML=`<p class="small">Bug hunt, ${n+1} of ${set.length}</p><h2>Which line is broken?</h2><div style="margin-top:12px">${code.split("\n").map((s,i)=>s?`<button class="op ln" data-i="${i}">${esc(s)}</button>`:"").join("")}</div><div role="status" id="gs"></div>`;
    m.querySelectorAll(".op").forEach(o=>o.onclick=()=>{const ok=o.dataset.i==bad;if(ok)score++;m.querySelectorAll(".op").forEach(p=>{p.disabled=true;if(p.dataset.i==bad)p.classList.add("r")});if(!ok)o.classList.add("x");after($("gs"),ok,why,()=>{n++;step()})})};step();
},
guess(m){
  const pool=GUESS.filter(g=>g[0]<=reach());let n=0,score=0;
  const step=async()=>{if(n>=6)return over(m,"guess",score,6);const code=pool[R(0,pool.length-1)][1]();
    m.innerHTML=`<p class="small">Be the computer, ${n+1} of 6</p><h2>What does this print?</h2><pre>${esc(code)}</pre><form class="ask"><input id="gin" class="gin" aria-label="What it prints" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false"><button class="go">Check</button></form><div role="status" id="gs"></div>`;
    const f=m.querySelector("form");f.onsubmit=async e=>{e.preventDefault();const a=$("gin").value.trim();if(!a||f.dataset.done)return;f.dataset.done=1;f.querySelector("button").disabled=true;
      try{const r=await run(code,[]),want=norm(r.out),ok=a.toLowerCase()==want.toLowerCase();if(ok)score++;if($("gs"))after($("gs"),ok,`It prints ${want}.`,()=>{n++;step()})}catch{delete f.dataset.done;f.querySelector("button").disabled=false;$("gs").textContent="Python didn't load. Check your connection and try again."}}};step();
},
play(m){
  m.innerHTML=`<h1>Your code</h1><p>Write anything you like. It's saved as you type.</p><div id="pg"></div><details><summary>What works in here</summary><p>Everything in the lessons, plus <code>import random</code> and <code>import math</code>. There are two pretend files, <code>shots.txt</code> and <code>hours.csv</code>.</p><p>It can't open your real files or run Nuke. For that you'd paste the code into Python on your computer.</p></details>`;
  const ed=editor("play",val("d-play")??`import random

snacks = ["crisps", "toast", "more toast"]
print("Tonight:", random.choice(snacks))`,"Your code",v=>put("d-play",v)),bar=el("div","bar",`<button class="go">Run</button><button class="alt">Copy</button><button class="alt">Clear</button>`),res=el("div");res.setAttribute("role","status");$("pg").append(ed.box,bar,res);
  const[r,c,x]=bar.children;let old=null;r.onclick=()=>tryRun(r,res,ed.get());
  c.onclick=async()=>{try{await navigator.clipboard.writeText(ed.get());c.textContent="Copied"}catch{c.textContent="Couldn't copy"}setTimeout(()=>c.textContent="Copy",1500)};
  x.onclick=()=>{if(old!=null){ed.set(old);old=null;x.textContent="Clear"}else{old=ed.get();ed.set("");res.innerHTML="";x.textContent="Undo clear"}};
},
cheat(m){cheatPage(m)},
days(m,n){daysPage(m,+n)},
project(m,n){projectPage(m,+n)}
};
function after(box,ok,why,next){box.innerHTML=`<div class="msg ${ok?"good":"bad"}"><p><b>${ok?"Got it.":"Not this time."}</b> ${esc(why)}</p></div>`;const b=el("button","go","Next");b.onclick=next;box.append(b);b.focus({preventScroll:true})}
function over(m,g,s,n){if(s>(val("g-"+g)??-1))put("g-"+g,s);m.innerHTML=`<h1>${s} of ${n}</h1><p>${s==n?"Clean sweep.":s>=n/2?"Not bad at all.":"Rough round. Go back over a lesson and have another go."}</p><div class="bar"><button class="go">Play again</button><a class="alt" href="#games">All games</a></div>`;m.querySelector("button").onclick=()=>V[g](m)}
const main=$("main"),TAB={project:"days",lesson:"learn",review:"learn",bugs:"games",guess:"games"};
function route(){
  runs++;const h=location.hash.slice(1)||"learn",i=h.indexOf("-"),v=i<0?h:h.slice(0,i),name=Object.hasOwn(V,v)?v:"learn";
  V[name](main,h.slice(i+1));$("hero").hidden=$("gh").hidden=name!="learn";if(name=="learn")hero();
  const tab=TAB[name]||name;document.querySelectorAll("nav a").forEach(a=>a.hash=="#"+tab?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
}
addEventListener("hashchange",()=>{route();scrollTo(0,0);main.focus({preventScroll:true})});
route();
const saved=local();
function drawGH(){
  $("gh").innerHTML=GH?`<details><summary>Saving<span>On</span></summary><p>Connected to <b>${esc(GH.repo)}</b>.</p><p><button class="alt" id="ghout">Disconnect this device</button></p><p class="small">Your other apps use this key too, so this disconnects them on this device as well. It doesn't delete anything.</p></details>`
  :`<details><summary>Save to GitHub<span>Off</span></summary><p>Use the same key as your Life hub. It starts with <code>github_pat_</code>.</p><form id="ghf"><label for="ghk">Access key</label><input id="ghk" type="password" autocomplete="off"><label for="ghr">Private repo</label><input id="ghr" value="martinaregan/life-hub-data" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="go">Connect</button></form></details>`;
  if(GH)$("ghout").onclick=()=>{try{localStorage.removeItem("lh-gh")}catch{}GH=null;drawGH();say("Disconnected. Progress is saved on this device only.")};
  else $("ghf").onsubmit=async e=>{e.preventDefault();const token=$("ghk").value.trim(),repo=$("ghr").value.trim();if(!token||!/^[\w.-]+\/[\w.-]+$/.test(repo))return say("Paste your key first.");
    GH={token,repo};say("Checking.");
    try{const r=await api("");if(!r.ok)throw r.status;if(!(await r.json()).private){GH=null;return say("That repo is public. Use your private one, so your progress stays private.")}localStorage.setItem("lh-gh",JSON.stringify(GH));drawGH();sync()}
    catch(x){GH=null;say(typeof x=="number"?"That key or repo didn't work. Check it and try again.":"Couldn't reach GitHub. Try again when you're online.")}};
}
async function sync(){ // on opening: bring in anything done on another device, then send anything missing
  if(!GH)return;try{const c=await ghGet(),had=JSON.stringify(c?.s||{});
    if(c&&merge(c.s)){local();if(/^#?(learn|games|cheat|days|project)?$/.test(location.hash))route()}
    const theirs=JSON.parse(had);if(Object.keys(S).some(k=>!theirs[k]||S[k].t>theirs[k].t))push();else say("Progress saved to GitHub.")}catch(e){say(trouble(e))}
}
drawGH();say(saved?"Progress is saved on this device.":"This browser isn't saving progress.");
setTimeout(()=>load().catch(()=>{}),400);sync();
if("serviceWorker"in navigator&&location.protocol=="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});
