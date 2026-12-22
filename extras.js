// The cheat sheet, the 100 Days course tracker and the project. app.js calls cheatPage, daysPage and projectPage.

// ---------- Cheat sheet. Each topic: symbol, name, lesson id, then [what you want to do, code, what it prints]
const CHEATS=[
["\" \"","Print","vars",[
["Show something",`print("hello")`,`hello`],
["Save a value",`name = "Mo"\nage = 4\nprint(name, age)`,`Mo 4`],
["Do a sum",`print(7 / 2)\nprint(7 // 2)\nprint(7 % 2)`,`3.5\n3\n1`],
["Add to a value",`score = 5\nscore += 1\nprint(score)`,`6`]]],
["?","Input","input",[
["Ask a question",`name = input("Name? ")\nprint("Hi", name)`],
["Ask for a number",`age = int(input("Age? "))\nprint(age + 1)`],
["Text to number",`print(int("4") + 1)`,`5`],
["Number to text",`print(str(4) + "th")`,`4th`]]],
["if","If / else","if",[
["Only if it's true",`n = 12\nif n > 10:\n    print("big")`,`big`],
["One or the other",`n = 3\nif n > 10:\n    print("big")\nelse:\n    print("small")`,`small`],
["More than two choices",`n = 7\nif n > 10:\n    print("big")\nelif n > 5:\n    print("medium")\nelse:\n    print("small")`,`medium`]]],
["==","Compare","compare",[
["Is it the same?",`print(3 == 3)\nprint(3 != 3)`,`True\nFalse`],
["More or less than",`print(5 > 3)\nprint(5 <= 3)`,`True\nFalse`],
["Both have to be true",`n = 7\nprint(n > 5 and n < 10)`,`True`],
["At least one is true",`day = "Sun"\nprint(day == "Sat" or day == "Sun")`,`True`],
["Flip it",`print(not True)`,`False`],
["Is it in there?",`print("a" in "cat")`,`True`]]],
["for","Loops","for",[
["Repeat 3 times",`for i in range(3):\n    print(i)`,`0\n1\n2`],
["Count from 1 to 3",`for i in range(1, 4):\n    print(i)`,`1\n2\n3`],
["Go through a list",`for pet in ["cat", "dog"]:\n    print(pet)`,`cat\ndog`],
["Keep going until",`n = 3\nwhile n > 0:\n    print(n)\n    n -= 1`,`3\n2\n1`],
["Stop early",`for i in range(9):\n    if i == 2:\n        break\n    print(i)`,`0\n1`]]],
["[ ]","Lists","list",[
["Make one",`pets = ["cat", "dog"]\nprint(pets)`,`['cat', 'dog']`],
["Get the first or last",`pets = ["cat", "dog", "fish"]\nprint(pets[0])\nprint(pets[-1])`,`cat\nfish`],
["Add to the end",`pets = ["cat"]\npets.append("dog")\nprint(pets)`,`['cat', 'dog']`],
["Take one out",`pets = ["cat", "dog"]\npets.remove("cat")\nprint(pets)`,`['dog']`],
["How many?",`print(len(["cat", "dog"]))`,`2`],
["Put in order",`print(sorted([3, 1, 2]))`,`[1, 2, 3]`]]],
["f\"\"","Text","fstring",[
["Put a value in text",`name = "Mo"\nprint(f"Hi {name}")`,`Hi Mo`],
["Add zeros, like v007",`n = 7\nprint(f"v{n:03d}")`,`v007`],
["Capitals or none",`print("Hi".upper())\nprint("Hi".lower())`,`HI\nhi`],
["Swap a bit",`print("my cat".replace(" ", "_"))`,`my_cat`],
["Trim the spaces",`print("  hi  ".strip())`,`hi`],
["Split into a list",`print("a_b_c".split("_"))`,`['a', 'b', 'c']`]]],
["def","Functions","def",[
["Make one and use it",`def hello():\n    print("hi")\n\nhello()`,`hi`],
["Give it a value",`def hello(name):\n    print("hi", name)\n\nhello("Mo")`,`hi Mo`],
["Get an answer back",`def add(a, b):\n    return a + b\n\nprint(add(2, 3))`,`5`]]],
["{ }","Dictionary","dict",[
["Look something up",`ages = {"Mo": 4}\nprint(ages["Mo"])`,`4`],
["Add or change one",`ages = {"Mo": 4}\nages["Jess"] = 7\nprint(ages["Jess"])`,`7`],
["If it might be missing",`ages = {"Mo": 4}\nprint(ages.get("Rex", 0))`,`0`],
["Go through it",`ages = {"Mo": 4, "Jess": 7}\nfor name, age in ages.items():\n    print(name, age)`,`Mo 4\nJess 7`]]],
["try","Files, errors","file",[
["Read a file",`with open("shots.txt") as f:\n    for line in f:\n        print(line.strip())`],
["Stop a crash",`try:\n    n = int("cat")\nexcept ValueError:\n    print("Not a number")`,`Not a number`]]],
["class","Classes","class",[
["Make your own type",`class Cat:\n    def __init__(self, name):\n        self.name = name\n\nmo = Cat("Mo")\nprint(mo.name)`,`Mo`],
["Give it something to do",`class Cat:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        print(self.name, "says meow")\n\nCat("Mo").speak()`,`Mo says meow`]]],
["import","Extras","vars",[
["Pick at random",`import random\nprint(random.choice(["tea", "coffee"]))`],
["A random number",`import random\nprint(random.randint(1, 6))`],
["Round a number",`print(round(3.14159, 2))`,`3.14`]]]
];
const paint=c=>{let o="",i=0;for(const m of c.matchAll(/(#.*)|(f?"[^"\n]*")|\b(print|input|int|str|len|range|sorted|round|open)\b(?=\()|\b(if|elif|else|for|while|in|and|or|not|def|return|class|import|from|try|except|with|as|break|True|False|None)\b|\b(\d+(?:\.\d+)?)\b/g)){o+=esc(c.slice(i,m.index))+`<i class="${m[1]?"hc":m[2]?"hs":m[3]?"hf":m[4]?"hk":"hn"}">${esc(m[0])}</i>`;i=m.index+m[0].length}return o+esc(c.slice(i))};
let cheatAt=2;
function cheatPage(m){
  m.innerHTML=`<h1>Cheat sheet</h1><input type="search" id="cq" class="find" placeholder="What do you want to do?" aria-label="Search the cheat sheet" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false"><div class="tiles" id="ct">${CHEATS.map((c,i)=>`<button data-i="${i}"><b>${esc(c[0])}</b>${c[1]}</button>`).join("")}</div><div id="cl"></div>`;
  const cards=(host,items)=>items.forEach(([t,code,out])=>{
    const c=el("section","ch",`<div class="chh"><h3>${esc(t)}</h3><button class="tryb">Try it</button></div><div class="chb"><pre>${paint(code)}</pre>${out!=null?`<p class="prints"><span>Prints</span><samp>${esc(out)}</samp></p>`:""}</div>`),b=c.querySelector("button"),box=c.querySelector(".chb"),was=box.innerHTML;let on=false;
    b.setAttribute("aria-label","Try it: "+t);b.onclick=()=>{on=!on;runs++;b.textContent=on?"Close":"Try it";box.innerHTML=on?"":was;if(on)runnable(box,code,"cheat-try-"+Math.random().toString(36).slice(2,8))};host.append(c)});
  const draw=()=>{const q=$("cq").value.trim().toLowerCase(),l=$("cl");l.innerHTML="";$("ct").hidden=!!q;
    if(!q){m.querySelectorAll(".tiles button").forEach((b,i)=>b.setAttribute("aria-pressed",i==cheatAt));const c=CHEATS[cheatAt];l.append(el("h2","",esc(c[1])));cards(l,c[3]);l.append(el("p","",`<a href="#lesson-${c[2]}">Go to the lesson</a>`));return}
    const w=q.split(/\s+/);let n=0;CHEATS.forEach(c=>{const hit=c[3].filter(x=>{const s=(c[1]+" "+c[0]+" "+x[0]+" "+x[1]).toLowerCase();return w.every(k=>s.includes(k))});if(hit.length){n+=hit.length;l.append(el("h2","",esc(c[1])));cards(l,hit)}});
    if(!n)l.append(el("p","","Nothing for that. Try one word, like <b>repeat</b>, <b>list</b> or <b>zeros</b>."))};
  $("cq").oninput=draw;m.querySelectorAll(".tiles button").forEach(b=>b.onclick=()=>{cheatAt=+b.dataset.i;draw()});draw();
}

// ---------- 100 Days of Code. Short topic names for each day of the Udemy course, in order
const COURSE="https://www.udemy.com/course/100-days-of-code/learn/";
const DAYS="Variables|Data types and text|If, else and logic|Random and lists|Loops|Functions and Karel|Hangman|Function inputs, Caesar cipher|Dictionaries, secret auction|Functions that return, calculator|Blackjack|Scope, number guessing|Debugging|Higher Lower game|Set up your computer, coffee machine|Classes and objects|Quiz project|Turtle drawing|Instances and state|Snake game, part 1|Snake game, part 2|Pong|Turtle Crossing|Files and folders|CSV files and pandas|List comprehension|Tkinter windows|Pomodoro timer|Password manager|Errors and JSON|Flash card app|Emails and dates|APIs, ISS notifier|Quiz app with an API|Keys and logins for APIs|Stock news alerts|Habit tracker|Workout tracker with Google Sheets|Flight deals, part 1|Flight deals, part 2|HTML basics|More HTML|CSS basics|More CSS|Web scraping|Musical time machine|Price tracker|Selenium browser bot|Job application bot|Swiping bot|Internet speed bot|Follower bot|Data entry capstone|Flask basics|Flask web addresses|Flask templates|Jinja templates|Bootstrap|Blog styling|Forms in Flask|Better forms with WTForms|Coffee and wifi site|Databases with SQLite|Top 10 films site|Web design|Build your own API|Blog, editing posts|Logins|Blog, adding users|Put a site online|Exploring data with pandas|Charts with Matplotlib|Joining data, Lego|Data over time|Plotly charts|NumPy|Linear regression|Nobel Prize data|Handwashing data|House prices capstone|Morse code converter|Portfolio website|Tic Tac Toe|Image watermarking|Typing speed test|Breakout|Cafe and wifi website|To-do list|Disappearing text|PDF to audiobook|Colours from an image|Your own web scraper|Dinosaur game bot|Space Invaders|A site that uses an API|Online shop|Automation task|Space race data|US police data|Predicting earnings".split("|");
const PARTS=[["Beginner",1,14],["Intermediate",15,31],["Intermediate plus",32,58],["Advanced",59,80],["Portfolio projects",81,100]];
const WITH={1:["vars","input"],2:["maths","fstring"],3:["if","else","compare","elif","and","or"],4:["list","append"],5:["for","range","total"],6:["def","while"],7:["looplist","while"],8:["param"],9:["dict","dictloop"],10:["return"],11:["filter","return"],12:["def"],13:["indent"],14:["dict","while"],16:["class"],17:["method"],24:["file"],25:["split","sheet"],26:["filter"],30:["try"]};

// ---------- The project. day = do it after this day of the course
const STEPS=[
{day:5,t:"List what's late",w:"phone",d:"A list of jobs and how many days each has left. Print the late ones.",ok:"It prints only the late jobs.",use:"Lists, loops, if",code:`jobs = ["Poster", "Website", "Photos"]
days_left = [3, -2, 0]

for i in range(len(jobs)):
    # print the job only if it's late
    print(jobs[i], days_left[i])`},
{day:10,t:"Sort it into three piles",w:"phone",d:"Turn each job into a dictionary. Write a function that says Late, Due soon or Fine.",ok:"Every job prints with the right word beside it.",use:"Dictionaries, functions, return",code:`jobs = [
    {"name": "Poster", "days": 3},
    {"name": "Website", "days": -2},
    {"name": "Photos", "days": 12},
]

def status(days):
    # return "Late", "Due soon" or "Fine"
    return "?"

for job in jobs:
    print(job["name"], status(job["days"]))`},
{day:15,t:"Put it on GitHub",w:"computer",d:"Move the code to PyCharm. Make a public repo and write three lines on what it's for.",ok:"A stranger could open the repo and understand it.",use:"PyCharm, GitHub, README"},
{day:17,t:"Give each job a class",w:"computer",d:"Make a Job class with a name, owner and deadline. Move your status function into it.",ok:"It does the same as before, with tidier code.",use:"Classes and methods"},
{day:26,t:"Load a real list",w:"computer",d:"Read the jobs from a CSV file. Make up about 40 jobs so there's something to look at.",ok:"Change the CSV, run it again, and the answer changes.",use:"CSV, pandas"},
{day:32,t:"Let it do the chasing",w:"computer",d:"Use real dates. Email yourself a Monday round-up of what's late and what's due this week. Handle a bad date without crashing.",ok:"The email arrives and makes sense without you explaining it.",use:"datetime, smtplib, try and except"},
{day:44,t:"Design the page",w:"computer",d:"Make the round-up as a web page with HTML and CSS. Make it look good, not like homework.",ok:"You can tell what's late in three seconds.",use:"HTML, CSS"},
{day:58,t:"Turn it into a website",w:"computer",d:"Flask fills that page in with your jobs. Add a way to show one person's jobs, or only the late ones.",ok:"It runs in your browser from real data.",use:"Flask, Jinja, Bootstrap"},
{day:64,t:"Add and edit jobs",w:"computer",d:"Swap the CSV for a database. Add forms to create, change and finish a job.",ok:"You could run it for a week without touching the code.",use:"SQLite, SQLAlchemy, forms"},
{day:70,t:"Put it online",w:"computer",d:"Add a login, plus a demo with the made-up jobs that anyone can open. Keep passwords and keys out of GitHub.",ok:"You can send someone a link and it works.",use:"Logins, hosting"},
{day:75,t:"Show why things run late",w:"computer",d:"Add a charts page. Which stage slips most? Who has too much on? Write one line under each chart saying what you'd do about it.",ok:"There's one finding you could talk about in an interview.",use:"pandas, Plotly"},
{day:82,t:"Write it up",w:"computer",d:"One page: the problem, what you built, what you'd change. Add screenshots, the live link, the code and a one-minute screen recording.",ok:"Somebody who can't code understands why it's useful.",use:"Your portfolio site"}
];
const dayDone=n=>!!val("day-"+n),stepDone=i=>!!val("step-"+i),nextDay=()=>{for(let n=1;n<=100;n++)if(!dayDone(n))return n;return 100};
const projName=()=>val("d-proj")||"On Track";
let dayAt=0;
function daysPage(m,arg){
  const now=nextDay(),n=arg>=1&&arg<=100?Math.floor(arg):now,L=(WITH[n]||[]).map(i=>LESSONS.find(l=>l.id==i)).filter(Boolean),total=DAYS.filter((_,i)=>dayDone(i+1)).length;
  const si=STEPS.findIndex((_,i)=>!stepDone(i)),st=STEPS[si],here=STEPS.findIndex(s=>s.day==n),link=val("d-link-"+n)||COURSE;
  m.innerHTML=`<p class="small">Day ${n} of 100${n>=15?", on a computer":""}</p><h1>${esc(DAYS[n-1])}</h1>
<div class="bar"><a class="go" target="_blank" rel="noopener" href="${esc(link)}">Watch on Udemy</a><button class="alt" id="dd">${dayDone(n)?"Undo":"Mark as done"}</button></div>
${here>=0?`<p class="msg good"><b>Project step ${here+1} comes after this one.</b> <a href="#project-${here+1}">${STEPS[here].t}</a></p>`:""}
${L.length?`<h3 class="gapt">Practise it here</h3>${L.map(l=>`<a class="row" href="#lesson-${l.id}">${l.t}<em class="${doneL(l)?"y":""}">${doneL(l)?"Done":"5 min"}</em></a>`).join("")}`:""}
<details class="top"><summary>Notes and video link</summary><label for="dn">Notes for Day ${n}</label><textarea id="dn" class="note" rows="4">${esc(val("d-note-"+n)||"")}</textarea>
<label for="dl">Link to this day's first video</label><input id="dl" class="find" type="url" inputmode="url" placeholder="https://www.udemy.com/..." value="${esc(val("d-link-"+n)||"")}" autocapitalize="off" autocorrect="off"><p class="small" id="dls" role="status">Without one, the button opens the course.</p></details>
<h2 class="gapt">Your project</h2>${st?`<a class="row" href="#project-${si+1}"><span><b>${esc(projName())}</b><br><span class="small">Next: ${st.t}, after Day ${st.day}</span></span><em>${si} of ${STEPS.length}</em></a>`:`<a class="row" href="#project"><b>${esc(projName())}</b><em class="y">Finished</em></a>`}
<h2 class="gapt">${total} of 100 done</h2><p class="small">Tap a day to open it. A dot means there's a project step.</p>
${PARTS.map(([p,a,b])=>`<h3 class="gapt">${p}</h3><div class="cal">${DAYS.slice(a-1,b).map((t,i)=>{const d=a+i;return`<a href="#days-${d}" class="${dayDone(d)?"y":""}${STEPS.some(s=>s.day==d)?" s":""}" ${d==n?'aria-current="date"':""} aria-label="Day ${d}, ${esc(t)}${dayDone(d)?", done":""}">${d}</a>`}).join("")}</div>`).join("")}`;
  $("dd").onclick=()=>{const was=dayDone(n);put("day-"+n,was?0:1);if(!was&&here<0&&n<100&&n==now)location.hash="#days-"+(n+1);else daysPage(m,n)};
  $("dn").oninput=e=>put("d-note-"+n,e.target.value);
  $("dl").onchange=e=>{const v=e.target.value.trim(),good=/^https:\/\/([\w-]+\.)?udemy\.com\//.test(v);if(v&&!good)return $("dls").textContent="That isn't a Udemy link, so I haven't saved it.";put("d-link-"+n,v);m.querySelector("a.go").href=v||COURSE;$("dls").textContent=v?"Saved. The button goes there now.":"Removed. The button opens the course."};
}
function projectPage(m,arg){
  const nx=STEPS.findIndex((_,i)=>!stepDone(i)),open=arg>=1&&arg<=STEPS.length?arg-1:nx,n=STEPS.filter((_,i)=>stepDone(i)).length;
  m.innerHTML=`<p class="small"><a href="#days">Course</a></p><h1 id="pn">${esc(projName())}</h1><p class="big">An app that spots jobs running late and does the chasing for you.</p>
<div class="prog" role="img" aria-label="${n} of ${STEPS.length} steps done">${STEPS.map((_,i)=>`<span class="${stepDone(i)?"y":""}"></span>`).join("")}</div>
<p>You build it in 12 steps as the course teaches you each bit. Everything in it is made up, so it's safe to show anyone.</p>
${STEPS.map((s,i)=>`<details ${i==open?"open":""} id="ps${i}"><summary>${s.t}<span class="${stepDone(i)?"yy":""}">${stepDone(i)?"Done":"After Day "+s.day}</span></summary><p>${s.d}</p><p><b>It's done when:</b> ${s.ok}</p><p class="small">Uses: ${s.use}. ${s.w=="phone"?"You can do this one on your phone.":"You'll need a computer."}</p>${s.code?`<div class="pc" data-i="${i}"></div>`:""}<div class="bar"><button class="${stepDone(i)?"alt":"go"}" data-s="${i}">${stepDone(i)?"Undo":"Mark as done"}</button></div></details>`).join("")}
<h2 class="gapt">What goes in the portfolio</h2><p>Three good things beat twenty course copies. Thousands of people have the same Snake and Hangman.</p>
<details><summary>1. ${esc(projName())}</summary><p>The main one. Live link, code and write-up.</p></details>
<details><summary>2. A data story</summary><p>After Day 80, pick a question you care about and find public data on it. Answer it with three charts and one page of writing.</p></details>
<details><summary>3. One small useful thing</summary><p>Something that saves you ten minutes a week. Pick one from Days 81 to 100 and change it until it's yours.</p></details>
<p class="small">You don't need to do all of Days 81 to 100. Pick the ones that help these three.</p>
<details><summary>Change the name</summary><label for="pr">Project name</label><input id="pr" class="find" maxlength="40" value="${esc(projName())}"></details>`;
  m.querySelectorAll(".pc").forEach(p=>{const i=+p.dataset.i,id="proj-"+i,ed=editor(id,val("d-proj-"+i)??STEPS[i].code,"Project code, step "+(i+1),v=>put("d-proj-"+i,v)),bar=el("div","bar",`<button class="go">Run</button><button class="alt">Copy</button>`),res=el("div");res.setAttribute("role","status");p.append(ed.box,bar,res);
    const[r,c]=bar.children;r.onclick=()=>tryRun(r,res,ed.get());c.onclick=async()=>{try{await navigator.clipboard.writeText(ed.get());c.textContent="Copied"}catch{c.textContent="Couldn't copy"}setTimeout(()=>c.textContent="Copy",1500)};
    p.closest("details").addEventListener("toggle",()=>ed.set(ed.get()))});
  m.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{const i=+b.dataset.s;put("step-"+i,stepDone(i)?0:1);projectPage(m,stepDone(i)?0:i+1)});
  $("pr").onchange=e=>{put("d-proj",e.target.value.trim());$("pn").textContent=projName()};
  if(arg>1)$("ps"+open).scrollIntoView({block:"start"});
}
