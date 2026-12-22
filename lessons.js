// The course. Edit the text here and the page picks it up.
// Exercise kinds: pick (what does it print), order (tap lines into order), fix and write (real code, checked by running it).
// alt: [find, replace, output] runs the answer again with a different value, so typing the answer in by hand doesn't pass.
const UNITS=["Warm-up","If and else","And, or, not","Loops","Lists","Working with text","Functions","Dictionaries","Files and errors","Classes","Scripts for work"];
const pick=(q,code,o,why)=>({k:"pick",q,code,o,why});
const order=(q,...lines)=>({k:"order",q,lines});
const fix=(q,start,out,sol,hint,x)=>({k:"fix",q,start,out,sol,hint,...x});
const write=(q,start,out,sol,hint,x)=>({k:"write",q,start,out,sol,hint,...x});
const has=(re,msg)=>[re,msg];
const LESSONS=[
{id:"vars",u:0,t:"Print and variables",text:`<p><code>print()</code> shows something on screen. A <b>variable</b> is a name that holds a value, so you can use it again.</p><p>Text needs quotes. Variable names don't.</p>`,
eg:`cat = "Biscuit"
print(cat)
print("Hello", cat)`,ex:[
pick("What does this print?",`snack = "crisps"
print(snack)`,["crisps","snack","\"snack\""],"No quotes in the print, so Python looks inside the variable."),
fix("This should print Friday. Fix it.",`day = "Friday"
print(dya)`,"Friday",`day = "Friday"
print(day)`,"Look at how the name is spelled on each line."),
write("Make a variable called city that holds Amsterdam, then print it.","","Amsterdam",`city = "Amsterdam"
print(city)`,"One line to make it, one line to print it. Text needs quotes.",{must:[has(/city\s*=/,"Make a variable called city first.")]})]},
{id:"maths",u:0,t:"Sums",text:`<p><code>+</code> <code>-</code> <code>*</code> <code>/</code> do what you'd expect. Two extra ones are handy:</p><ul><li><code>//</code> divides and drops the decimals</li><li><code>%</code> gives what's left over</li></ul>`,
eg:`print(7 / 2)
print(7 // 2)
print(7 % 2)`,ex:[
pick("10 slices, 4 people. What does this print?",`print(10 % 4)`,["2","2.5","4"],"Everyone gets 2, which uses 8. There are 2 left over."),
order("Put these in order so it prints 48.",`frames = 24`,`seconds = 2`,`total = frames * seconds`,`print(total)`),
write("price is 12. Print what 3 of them cost, using price.",`price = 12
`,"36",`price = 12
print(price * 3)`,"Use * to multiply.",{alt:["price = 12","price = 5","15"]})]},
{id:"input",u:0,t:"Asking for input",text:`<p><code>input()</code> asks a question and waits. Whatever you type comes back as <b>text</b>, even if it's a number.</p><p>Wrap it in <code>int()</code> when you want to do sums with it.</p>`,
eg:`age = int(input("How old is the cat? "))
print(age + 1)`,ex:[
pick("You type 5. What does this print?",`n = input("Number? ")
print(n + n)`,["55","10","5"],"It's text, so + sticks the two together. With int() it would be 10."),
fix("This should add 1 to the number you type. Fix it. I'll test it by typing 4.",`n = input("Number? ")
print(n + 1)`,"5",`n = int(input("Number? "))
print(n + 1)`,"Wrap the whole input(...) in int( ).",{in:["4"]}),
write("Ask for a name, then print Hi and the name. I'll test it by typing Sam.","","Hi Sam",`name = input("Name? ")
print("Hi", name)`,"print(\"Hi\", name) puts the space in for you.",{in:["Sam"],must:[has(/input\s*\(/,"Use input() to ask for the name.")]})]},

{id:"if",u:1,t:"If",text:`<p>An <code>if</code> asks a yes or no question. If the answer's yes, Python runs the line under it. If it's no, it skips that line.</p><p>The <code>if</code> line always ends with a colon.</p>`,
eg:`temp = 2
if temp < 5:
    print("Wear a coat")
print("Off you go")`,ex:[
pick("What does this print?",`score = 3
if score > 5:
    print("Win")
print("Done")`,["Done","Win, then Done","Nothing"],"3 isn't more than 5, so Win is skipped. Done isn't inside the if, so it always prints."),
fix("There's one thing missing. Fix it.",`hour = 23
if hour > 22
    print("Go to bed")`,"Go to bed",`hour = 23
if hour > 22:
    print("Go to bed")`,"What does every if line end with?"),
write("If cups is more than 3, print Too much coffee.",`cups = 5
`,"Too much coffee",`cups = 5
if cups > 3:
    print("Too much coffee")`,"if cups > 3: then an indented print under it.",{alt:["cups = 5","cups = 1",""]})]},
{id:"indent",u:1,t:"The space at the start",text:`<p>The space at the start of a line is called the <b>indent</b>. It tells Python which lines belong to the <code>if</code>.</p><p>Four spaces means inside. No spaces means outside. The <b>indent</b> button above the keyboard adds four.</p>`,
eg:`hungry = False
if hungry:
    print("Inside the if")
    print("Also inside")
print("Outside, so it always runs")`,ex:[
pick("What does this print?",`rain = False
if rain:
    print("Umbrella")
    print("Boots")
print("Leave")`,["Leave","Boots, then Leave","Umbrella, Boots, Leave"],"Both indented lines belong to the if, so both are skipped."),
fix("Python says it expected an indent. Fix it.",`tired = True
if tired:
print("Nap time")`,"Nap time",`tired = True
if tired:
    print("Nap time")`,"Tap in front of print, then tap indent."),
order("Put these in order. It should print Warm and then Bye.",`temp = 25`,`if temp > 20:`,`    print("Warm")`,`print("Bye")`)]},
{id:"else",u:1,t:"Else",text:`<p><code>else</code> means "otherwise". It runs when the <code>if</code> was a no.</p><p>It never has a question of its own, only a colon, and it lines up with the <code>if</code>.</p>`,
eg:`frame = 1050
if frame > 1000:
    print("Shot has started")
else:
    print("Still in handles")`,ex:[
pick("What does this print?",`money = 4
if money > 10:
    print("Takeaway")
else:
    print("Toast")`,["Toast","Takeaway","Takeaway, then Toast"],"4 isn't more than 10, so the else runs. You only ever get one of the two."),
fix("else shouldn't have a question. Fix it.",`age = 15
if age > 17:
    print("Can vote")
else age < 18:
    print("Not yet")`,"Not yet",`age = 15
if age > 17:
    print("Can vote")
else:
    print("Not yet")`,"Everything after the word else goes, apart from the colon."),
write("If battery is less than 20, print Charge it. Otherwise print Fine.",`battery = 60
`,"Fine",`battery = 60
if battery < 20:
    print("Charge it")
else:
    print("Fine")`,"Four lines: if, print, else, print.",{alt:["battery = 60","battery = 5","Charge it"]})]},
{id:"compare",u:1,t:"Comparing things",text:`<ul><li><code>==</code> the same as</li><li><code>!=</code> not the same as</li><li><code>&gt;</code> more than, <code>&lt;</code> less than</li><li><code>&gt;=</code> that number or more</li><li><code>&lt;=</code> that number or less</li></ul><p>One <code>=</code> stores a value. Two <code>==</code> asks a question.</p>`,
eg:`version = 3
print(version == 3)
print(version != 3)
print(version >= 3)`,ex:[
pick("What does this print?",`frame = 1000
if frame > 1000:
    print("Started")
else:
    print("Handles")`,["Handles","Started","Nothing"],"1000 isn't more than 1000. With >= it would print Started."),
fix("This should check if cats is 2. Fix it.",`cats = 2
if cats = 2:
    print("Full house")`,"Full house",`cats = 2
if cats == 2:
    print("Full house")`,"You're asking a question, so you need two."),
write("If cats equals 2, print Full house. Otherwise print Someone's missing.",`cats = 1
`,"Someone's missing",`cats = 1
if cats == 2:
    print("Full house")
else:
    print("Someone's missing")`,"Use double quotes round Someone's missing, because it has an apostrophe in it.",{alt:["cats = 1","cats = 2","Full house"]})]},
{id:"elif",u:1,t:"More than two choices",text:`<p><code>elif</code> is short for "else if". It asks another question, but only if everything above it was a no.</p><p>Python stops at the first yes. So the order matters.</p>`,
eg:`temp = 15
if temp > 25:
    print("Shorts")
elif temp > 10:
    print("Jacket")
else:
    print("Big coat")`,ex:[
pick("What does this print?",`score = 95
if score > 90:
    print("Gold")
elif score > 50:
    print("Silver")
else:
    print("Bronze")`,["Gold","Gold, then Silver","Silver"],"95 passes the first question, so Python prints Gold and skips the rest."),
order("Put these in order. It should print Amber.",`light = "amber"`,`if light == "green":`,`    print("Go")`,`elif light == "amber":`,`    print("Amber")`,`else:`,`    print("Stop")`),
write("If stars is 5, print Great. If it's 3 or more, print Okay. Otherwise print Skip it.",`stars = 4
`,"Okay",`stars = 4
if stars == 5:
    print("Great")
elif stars >= 3:
    print("Okay")
else:
    print("Skip it")`,"if stars == 5, then elif stars >= 3, then else.",{alt:["stars = 4","stars = 1","Skip it"]})]},

{id:"and",u:2,t:"And",text:`<p><code>and</code> needs <b>both</b> sides to be true.</p><p>It's how you check if a number is in a range: at least this, and no more than that.</p>`,
eg:`hour = 14
if hour >= 9 and hour < 18:
    print("At work")`,ex:[
pick("What does this print?",`dry = True
warm = False
if dry and warm:
    print("Park")
else:
    print("Sofa")`,["Sofa","Park","Nothing"],"Only one side is true. and needs both."),
fix("This should print In range when n is from 1 to 10. Fix the broken line.",`n = 7
if n >= 1 and <= 10:
    print("In range")`,"In range",`n = 7
if n >= 1 and n <= 10:
    print("In range")`,"Each side has to be a full question, so say n both times."),
write("If frame is from 1001 to 1100, print Good. Otherwise print Check it.",`frame = 1200
`,"Check it",`frame = 1200
if frame >= 1001 and frame <= 1100:
    print("Good")
else:
    print("Check it")`,"frame >= 1001 and frame <= 1100",{alt:["frame = 1200","frame = 1100","Good"]})]},
{id:"or",u:2,t:"Or",text:`<p><code>or</code> needs at least <b>one</b> side to be true.</p><p>Watch out: write the full question on both sides. <code>day == "Sat" or "Sun"</code> looks right but is always true.</p>`,
eg:`day = "Sun"
if day == "Sat" or day == "Sun":
    print("Lie in")`,ex:[
pick("What does this print?",`has_key = False
has_code = True
if has_key or has_code:
    print("Open")
else:
    print("Locked")`,["Open","Locked","Open, then Locked"],"One yes is enough for or."),
fix("It's Monday, so this should print Work. Fix the if line.",`day = "Mon"
if day == "Sat" or "Sun":
    print("Weekend")
else:
    print("Work")`,"Work",`day = "Mon"
if day == "Sat" or day == "Sun":
    print("Weekend")
else:
    print("Work")`,"The right side needs day == as well.",{alt:["\"Mon\"","\"Sun\"","Weekend"]}),
write("If pet is cat or dog, print Fluffy. Otherwise print Not fluffy.",`pet = "fish"
`,"Not fluffy",`pet = "fish"
if pet == "cat" or pet == "dog":
    print("Fluffy")
else:
    print("Not fluffy")`,"Write pet == on both sides of or.",{alt:["\"fish\"","\"dog\"","Fluffy"]})]},
{id:"not",u:2,t:"Not",text:`<p><code>not</code> flips a yes to a no, and a no to a yes.</p><p><code>if not done:</code> reads almost like English.</p>`,
eg:`approved = False
if not approved:
    print("Send another version")`,ex:[
pick("What does this print?",`raining = True
if not raining:
    print("Cycle")
else:
    print("Tram")`,["Tram","Cycle","Nothing"],"raining is True, so not raining is False."),
order("Put these in order. It should print Feed the cat.",`fed = False`,`if not fed:`,`    print("Feed the cat")`,`else:`,`    print("Nice try, cat")`),
write("If it's not locked, print Lock the door. Otherwise print All good.",`locked = False
`,"Lock the door",`locked = False
if not locked:
    print("Lock the door")
else:
    print("All good")`,"if not locked:",{alt:["locked = False","locked = True","All good"]})]},

{id:"for",u:3,t:"Repeat with for",text:`<p>A <code>for</code> loop runs the same lines again and again.</p><p><code>range(3)</code> gives 0, 1, 2. It starts at 0, so you get three numbers but never see a 3.</p>`,
eg:`for i in range(3):
    print("Take", i)`,ex:[
pick("What's the last number this prints?",`for i in range(5):
    print(i)`,["4","5","6"],"range(5) gives five numbers starting at 0, so it stops at 4."),
fix("This should print Meow twice. Fix it.",`for i in range(2)
    print("Meow")`,"Meow\nMeow",`for i in range(2):
    print("Meow")`,"for lines end the same way as if lines."),
write("Print Hello four times, using a loop.","","Hello\nHello\nHello\nHello",`for i in range(4):
    print("Hello")`,"for i in range(4): and an indented print.",{must:[has(/for\s/,"Use a for loop, so you only type the print once.")]})]},
{id:"range",u:3,t:"Choosing where to start",text:`<p><code>range(start, stop)</code> starts where you say and stops <b>before</b> the second number.</p><p>If you want the last number included, add 1 to it.</p>`,
eg:`for frame in range(1001, 1004):
    print(frame)`,ex:[
pick("Which numbers does this print?",`for n in range(2, 5):
    print(n)`,["2, 3, 4","2, 3, 4, 5","0, 1, 2, 3, 4"],"It starts at 2 and stops before 5."),
fix("This should print 1, 2 and 3. It stops too early. Fix it.",`for n in range(1, 3):
    print(n)`,"1\n2\n3",`for n in range(1, 4):
    print(n)`,"The second number isn't included."),
write("Print the frames from 1001 to 1005, including 1005.","","1001\n1002\n1003\n1004\n1005",`for frame in range(1001, 1006):
    print(frame)`,"Stop one past the last frame you want.",{must:[has(/range\s*\(/,"Use range().")]})]},
{id:"total",u:3,t:"Adding things up",text:`<p>To add up in a loop, start a total at 0 <b>before</b> the loop, then add to it inside.</p><p><code>total += n</code> means "add n to what's already there".</p>`,
eg:`total = 0
for n in range(1, 4):
    total += n
print(total)`,ex:[
pick("What does this print?",`total = 0
for i in range(3):
    total += 10
print(total)`,["30","10","20"],"It adds 10 three times. The print isn't indented, so you only see the end result."),
fix("This should print 15 at the end. The total keeps going back to 0. Fix it.",`for i in range(3):
    total = 0
    total += 5
print(total)`,"15",`total = 0
for i in range(3):
    total += 5
print(total)`,"Move total = 0 above the loop, with no indent."),
order("Put these in order. It should print 6.",`total = 0`,`for n in range(1, 4):`,`    total += n`,`print(total)`)]},
{id:"while",u:3,t:"Repeat with while",text:`<p><code>while</code> keeps going for as long as something's true. Use it when you don't know how many times you'll need.</p><p>Something inside has to change, or it never stops. If that happens here, the app stops it for you after a few seconds.</p>`,
eg:`treats = 3
while treats > 0:
    print("Treats left:", treats)
    treats -= 1
print("All gone")`,ex:[
pick("How many times does this print Go?",`n = 0
while n < 3:
    print("Go")
    n += 1`,["3","2","It never stops"],"n is 0, 1 and 2. When it gets to 3 the answer's no."),
fix("This one never stops. It should print 2, then 1. Fix it.",`n = 2
while n > 0:
    print(n)`,"2\n1",`n = 2
while n > 0:
    print(n)
    n -= 1`,"Take 1 away from n inside the loop."),
write("Count down from 3 to 1 with while, then print Lift off.",`n = 3
`,"3\n2\n1\nLift off",`n = 3
while n > 0:
    print(n)
    n -= 1
print("Lift off")`,"The last print has no indent, so it runs after the loop.",{must:[has(/while\s/,"Use while for this one.")]})]},

{id:"list",u:4,t:"Making a list",text:`<p>A list holds lots of things in order, inside square brackets.</p><p>Python counts from 0, so <code>[0]</code> is the first one. <code>[-1]</code> is the last.</p>`,
eg:`shots = ["sh010", "sh020", "sh030"]
print(shots[0])
print(shots[-1])`,ex:[
pick("What does this print?",`food = ["pasta", "soup", "curry"]
print(food[1])`,["soup","pasta","curry"],"Counting starts at 0, so 1 is the second one."),
fix("This should print the third colour. Fix it.",`colours = ["red", "green", "blue"]
print(colours[3])`,"blue",`colours = ["red", "green", "blue"]
print(colours[2])`,"The first is 0. What does that make the third?"),
write("Make a list called cats with Tom and Jess in it. Print the first one.","","Tom",`cats = ["Tom", "Jess"]
print(cats[0])`,"Square brackets, quotes and a comma between them.",{must:[has(/cats\s*=\s*\[/,"Make a list called cats with square brackets."),has(/cats\s*\[\s*0\s*\]/,"Use cats[0] to get the first one.")]})]},
{id:"append",u:4,t:"Adding and counting",text:`<p><code>.append()</code> adds something to the end of a list. <code>len()</code> tells you how many things are in it.</p>`,
eg:`jobs = ["roto"]
jobs.append("key")
print(jobs)
print(len(jobs))`,ex:[
pick("What does this print?",`bag = ["keys", "phone"]
bag.append("gum")
print(len(bag))`,["3","2","gum"],"Two to start with, plus one."),
fix("This should add milk to the list. Fix it.",`shop = ["bread"]
shop.add("milk")
print(shop)`,"['bread', 'milk']",`shop = ["bread"]
shop.append("milk")
print(shop)`,"The word for adding to a list is append."),
write("Add sh030 to the list, then print how many shots there are.",`shots = ["sh010", "sh020"]
`,"3",`shots = ["sh010", "sh020"]
shots.append("sh030")
print(len(shots))`,"append first, then print(len(shots)).",{must:[has(/append/,"Use append to add it."),has(/len\s*\(/,"Use len() to count them.")]})]},
{id:"looplist",u:4,t:"Going through a list",text:`<p>A <code>for</code> loop can go through a list one thing at a time. You choose the name for each one.</p><p>People usually use the single word: <code>for shot in shots</code>.</p>`,
eg:`shots = ["sh010", "sh020"]
for shot in shots:
    print("Rendering", shot)`,ex:[
pick("What does this print?",`for pet in ["cat", "dog"]:
    print(pet)`,["cat, then dog","pet, then pet","cat"],"pet is cat the first time and dog the second."),
order("Put these in order. It should print Hi Ana and then Hi Bo.",`names = ["Ana", "Bo"]`,`for name in names:`,`    print("Hi", name)`),
write("Go through the list and print each film.",`films = ["Alien", "Jaws", "Up"]
`,"Alien\nJaws\nUp",`films = ["Alien", "Jaws", "Up"]
for film in films:
    print(film)`,"for film in films:",{must:[has(/for\s/,"Use a for loop.")]})]},
{id:"filter",u:4,t:"Picking things out",text:`<p>Put an <code>if</code> inside a loop and you can pick out only what you want. This is half of all useful scripts.</p><p>The <code>if</code> is indented once. What's inside it is indented twice.</p>`,
eg:`frames = [12, 250, 8, 300]
for f in frames:
    if f > 100:
        print(f)`,ex:[
pick("What does this print?",`for n in [3, 8, 5]:
    if n > 4:
        print(n)`,["8, then 5","3, then 8, then 5","8"],"3 is too small. The other two pass."),
fix("The print needs to be inside the if. It should print only 9. Fix it.",`for n in [2, 9]:
    if n > 5:
    print(n)`,"9",`for n in [2, 9]:
    if n > 5:
        print(n)`,"Inside a loop and inside an if means two indents."),
write("Print only the prices under 10.",`prices = [4, 25, 9, 12]
`,"4\n9",`prices = [4, 25, 9, 12]
for p in prices:
    if p < 10:
        print(p)`,"Loop through prices, then an if inside.",{must:[has(/for\s/,"Use a for loop.")],alt:["12]","1]","4\n9\n1"]})]},

{id:"fstring",u:5,t:"Mixing text and values",text:`<p>Put an <code>f</code> before the quotes and anything in <code>{ }</code> gets swapped for its value.</p><p><code>{n:03d}</code> pads a number with zeros to three digits. That's how you get v007.</p>`,
eg:`shot = "sh010"
v = 7
print(f"{shot}_comp_v{v:03d}")`,ex:[
pick("What does this print?",`n = 5
print("I have {n} cats")`,["I have {n} cats","I have 5 cats","I have n cats"],"There's no f before the quotes, so it's only text."),
fix("This should print Hi Mo. Fix it.",`name = "Mo"
print("Hi {name}")`,"Hi Mo",`name = "Mo"
print(f"Hi {name}")`,"One letter is missing, right before the first quote."),
write("Print sh020_v004 using shot and v.",`shot = "sh020"
v = 4
`,"sh020_v004",`shot = "sh020"
v = 4
print(f"{shot}_v{v:03d}")`,"f\"{shot}_v{v:03d}\"",{alt:["v = 4","v = 12","sh020_v012"]})]},
{id:"methods",u:5,t:"Changing text",text:`<ul><li><code>.upper()</code> and <code>.lower()</code> change the case</li><li><code>.strip()</code> removes spaces at the ends</li><li><code>.replace("a", "b")</code> swaps one bit for another</li></ul><p>They give you a <b>new</b> piece of text, so save it if you want to keep it.</p>`,
eg:`name = "  My File.MOV "
name = name.strip()
name = name.lower()
print(name.replace(" ", "_"))`,ex:[
pick("What does this print?",`word = "hello"
word.upper()
print(word)`,["hello","HELLO","Hello"],"The new version was never saved. You'd need word = word.upper()."),
fix("This should print big. Fix it.",`size = "BIG"
print(size.lower)`,"big",`size = "BIG"
print(size.lower())`,"It needs brackets at the end to actually do it."),
write("Swap the spaces for underscores and print the result.",`title = "final final v2"
`,"final_final_v2",`title = "final final v2"
print(title.replace(" ", "_"))`,"title.replace(\" \", \"_\")",{alt:["final final v2","a b","a_b"]})]},
{id:"split",u:5,t:"Splitting text up",text:`<p><code>.split("_")</code> cuts text into a list wherever it finds that character. Then you pick the bit you want.</p>`,
eg:`file = "sh010_comp_v003"
parts = file.split("_")
print(parts)
print(parts[0])`,ex:[
pick("What does this print?",`date = "22-12-2026"
bits = date.split("-")
print(bits[2])`,["2026","12","22"],"The list is 22, 12, 2026. Number 2 is the third one."),
order("Put these in order. It should print v003.",`file = "sh010_comp_v003"`,`parts = file.split("_")`,`print(parts[-1])`),
write("Print only the first name.",`person = "Grace Hopper"
`,"Grace",`person = "Grace Hopper"
parts = person.split(" ")
print(parts[0])`,"Split on the space, then take [0].",{alt:["Grace Hopper","Ada Lovelace","Ada"]})]},

{id:"def",u:6,t:"Making your own command",text:`<p>A <b>function</b> is a bit of code with a name, so you can use it again without retyping it.</p><p><code>def</code> makes it. Nothing happens until you <b>call</b> it by writing its name with brackets.</p>`,
eg:`def feed_cats():
    print("Open tin")
    print("Stand back")

feed_cats()`,ex:[
pick("What does this print?",`def hello():
    print("Hi")

print("Bye")`,["Bye","Hi, then Bye","Hi"],"The function gets made but nobody calls it."),
fix("This should print Beep, but nothing happens. Fix it.",`def beep():
    print("Beep")

beep`,"Beep",`def beep():
    print("Beep")

beep()`,"Calling it needs brackets."),
write("Make a function called shout that prints HEY. Call it twice.","","HEY\nHEY",`def shout():
    print("HEY")

shout()
shout()`,"def shout(): with an indented print, then shout() on two lines.",{must:[has(/def\s+shout/,"Start with def shout():")]})]},
{id:"param",u:6,t:"Giving it something",text:`<p>Put a name in the brackets and you can hand the function a value each time.</p><p>If it takes two, separate them with a comma and give them in the same order.</p>`,
eg:`def greet(name):
    print(f"Hi {name}")

greet("Ana")
greet("Bo")`,ex:[
pick("What does this print?",`def double(n):
    print(n * 2)

double(6)`,["12","6","n"],"n becomes 6 for that call."),
fix("This should print Hello Kim. Fix it.",`def hello(name):
    print(f"Hello {name}")

hello()`,"Hello Kim",`def hello(name):
    print(f"Hello {name}")

hello("Kim")`,"The function wants a name and it isn't getting one."),
write("Make a function called area that takes w and h and prints w times h. Call it with 3 and 4.","","12",`def area(w, h):
    print(w * h)

area(3, 4)`,"def area(w, h):",{must:[has(/def\s+area\s*\(\s*\w+\s*,\s*\w+/,"Make a function called area that takes two values."),has(/area\s*\(\s*3\s*,\s*4\s*\)/,"Call it with area(3, 4).")]})]},
{id:"return",u:6,t:"Getting an answer back",text:`<p><code>print</code> shows you something. <code>return</code> <b>hands it back</b>, so the rest of your code can use it.</p><p>The function stops as soon as it hits a return.</p>`,
eg:`def seconds(frames):
    return frames / 24

length = seconds(48)
print(length)`,ex:[
pick("What does this print?",`def add_one(n):
    return n + 1

x = add_one(4)
print(x * 2)`,["10","5","9"],"add_one hands back 5, then 5 times 2."),
fix("This prints None. It should print 9. Fix it.",`def square(n):
    n * n

print(square(3))`,"9",`def square(n):
    return n * n

print(square(3))`,"It works out the answer but never hands it back."),
write("Make a function called half that returns n divided by 2. Print half(10).","","5.0",`def half(n):
    return n / 2

print(half(10))`,"def half(n): then return n / 2",{must:[has(/def\s+half/,"Make a function called half."),has(/return/,"Use return to hand the answer back.")],alt:["half(10)","half(7)","3.5"]})]},

{id:"dict",u:7,t:"Looking things up",text:`<p>A <b>dictionary</b> matches one thing to another, like a contacts list. It uses curly brackets.</p><p>The bit before the colon is the <b>key</b>. You use the key to look up the value.</p>`,
eg:`status = {"sh010": "approved", "sh020": "in progress"}
print(status["sh010"])
status["sh030"] = "waiting"
print(len(status))`,ex:[
pick("What does this print?",`ages = {"Tom": 4, "Jess": 7}
print(ages["Jess"])`,["7","4","Jess"],"Jess is the key and 7 is her value."),
fix("This should print 3. Fix it.",`stock = {"milk": 3}
print(stock["Milk"])`,"3",`stock = {"milk": 3}
print(stock["milk"])`,"Capital letters count."),
write("Add tea with a price of 2, then print the price of tea.",`prices = {"coffee": 3}
`,"2",`prices = {"coffee": 3}
prices["tea"] = 2
print(prices["tea"])`,"prices[\"tea\"] = 2",{must:[has(/prices\s*\[\s*["']tea["']\s*\]\s*=|["']tea["']\s*:/,"Put tea into prices first.")]})]},
{id:"dictloop",u:7,t:"Going through a dictionary",text:`<p><code>.items()</code> gives you the key and the value together, so you need two names in the loop.</p>`,
eg:`hours = {"Ana": 8, "Bo": 6}
for name, h in hours.items():
    print(f"{name}: {h} hours")`,ex:[
pick("What does this print?",`marks = {"Ann": 40, "Ben": 80}
for name, m in marks.items():
    if m > 50:
        print(name)`,["Ben","80","Ann, then Ben"],"Only Ben has more than 50, and it prints the name."),
order("Put these in order. It should print a line for each pet.",`pets = {"Tom": "cat", "Rex": "dog"}`,`for name, kind in pets.items():`,`    print(name, "is a", kind)`),
write("Print the name of each shot that's late.",`shots = {"sh010": "late", "sh020": "done", "sh030": "late"}
`,"sh010\nsh030",`shots = {"sh010": "late", "sh020": "done", "sh030": "late"}
for name, status in shots.items():
    if status == "late":
        print(name)`,"Loop with .items(), then an if inside.",{must:[has(/for\s/,"Use a for loop.")],alt:["\"done\"","\"late\"","sh010\nsh020\nsh030"]})]},
{id:"count",u:7,t:"Counting with a dictionary",text:`<p>To count how often things turn up, start with an empty dictionary and add 1 each time.</p><p><code>.get(x, 0)</code> means "give me the count for x, or 0 if it isn't there yet".</p>`,
eg:`votes = ["pizza", "sushi", "pizza"]
count = {}
for v in votes:
    count[v] = count.get(v, 0) + 1
print(count)`,ex:[
pick("What does this print?",`box = {"red": 2}
print(box.get("blue", 0))`,["0","2","An error"],"blue isn't there, so you get the 0."),
fix("This crashes because the letter isn't in there yet. It should print 2. Fix it.",`count = {}
for letter in "aa":
    count[letter] = count[letter] + 1
print(count["a"])`,"2",`count = {}
for letter in "aa":
    count[letter] = count.get(letter, 0) + 1
print(count["a"])`,"Use count.get(letter, 0) on the right side."),
write("Count the statuses, then print how many are done.",`statuses = ["done", "late", "done", "done"]
count = {}
`,"3",`statuses = ["done", "late", "done", "done"]
count = {}
for s in statuses:
    count[s] = count.get(s, 0) + 1
print(count["done"])`,"It's the same loop as the example.",{must:[has(/for\s/,"Loop through the list.")],alt:["\"late\"","\"done\"","4"]})]},

{id:"file",u:8,t:"Reading a file",text:`<p><code>with open("name.txt") as f:</code> opens a file and closes it again for you. Then you can loop through its lines.</p><p>Each line has a hidden line break on the end. <code>.strip()</code> gets rid of it.</p><p>There's a pretend file in here called <b>shots.txt</b> with three shots in it.</p>`,
eg:`with open("shots.txt") as f:
    for line in f:
        print(line.strip())`,ex:[
pick("Why do we use strip() here?",`for line in f:
    print(line.strip())`,["To remove the line break on the end","To close the file","To make it lower case"],"Without it you'd get a blank line after each one."),
order("Put these in order to print each line in the file.",`with open("shots.txt") as f:`,`    for line in f:`,`        print(line.strip())`),
write("Count the lines in shots.txt and print the number.","","3",`total = 0
with open("shots.txt") as f:
    for line in f:
        total += 1
print(total)`,"Start total at 0, then add 1 for each line.",{must:[has(/open\s*\(/,"Open the file first.")]})]},
{id:"try",u:8,t:"When things go wrong",text:`<p><code>try</code> says "have a go at this". If it fails, Python jumps to <code>except</code> and carries on, with no crash.</p><p>Name the error you're expecting, so it doesn't hide other mistakes. <code>ValueError</code> is the one you get when <code>int()</code> can't make a number.</p>`,
eg:`text = "twelve"
try:
    print(int(text))
except ValueError:
    print("That's not a number")`,ex:[
pick("What does this print?",`try:
    n = int("5")
    print("Got", n)
except ValueError:
    print("Nope")`,["Got 5","Nope","Got 5, then Nope"],"Nothing went wrong, so except is skipped."),
fix("This should print Bad number and not crash. Fix it.",`text = "abc"
try:
    print(int(text))
except KeyError:
    print("Bad number")`,"Bad number",`text = "abc"
try:
    print(int(text))
except ValueError:
    print("Bad number")`,"It's catching the wrong kind of error."),
write("Turn each item into a number and print it. If it won't work, print Skipped.",`items = ["10", "cat", "7"]
`,"10\nSkipped\n7",`items = ["10", "cat", "7"]
for item in items:
    try:
        print(int(item))
    except ValueError:
        print("Skipped")`,"Put try and except inside the loop.",{must:[has(/try\s*:/,"Use try and except.")],alt:["\"cat\"","\"3\"","10\n3\n7"]})]},

{id:"class",u:9,t:"Making your own type",text:`<p>A <b>class</b> is a template. You use it to make <b>objects</b> that all have the same details.</p><p><code>__init__</code> runs when you make one. <code>self</code> means "this one I'm working on".</p>`,
eg:`class Shot:
    def __init__(self, name, frames):
        self.name = name
        self.frames = frames

a = Shot("sh010", 96)
print(a.name, a.frames)`,ex:[
pick("What does this print?",`class Cat:
    def __init__(self, name):
        self.name = name

one = Cat("Tom")
two = Cat("Jess")
print(one.name)`,["Tom","Jess","one"],"Each object keeps its own name."),
fix("This crashes because the name never gets saved on the object. Fix it.",`class Dog:
    def __init__(self, name):
        name = name

d = Dog("Rex")
print(d.name)`,"Rex",`class Dog:
    def __init__(self, name):
        self.name = name

d = Dog("Rex")
print(d.name)`,"Save it on this one with self."),
write("Finish it: make a Film called Jaws from 1975, then print its year.",`class Film:
    def __init__(self, title, year):
        self.title = title
        self.year = year

`,"1975",`class Film:
    def __init__(self, title, year):
        self.title = title
        self.year = year

f = Film("Jaws", 1975)
print(f.year)`,"f = Film(\"Jaws\", 1975)",{must:[has(/Film\s*\(\s*["']Jaws/,"Make one with Film(\"Jaws\", 1975)."),has(/\.year\s*\)/,"Print the year from your object.")]})]},
{id:"method",u:9,t:"Things it can do",text:`<p>A function inside a class is called a <b>method</b>. You've been using them already: <code>shots.append()</code> is one.</p><p>The first thing in its brackets is always <code>self</code>, but you don't pass it when you call it.</p>`,
eg:`class Shot:
    def __init__(self, name):
        self.name = name
        self.version = 1

    def bump(self):
        self.version += 1

a = Shot("sh010")
a.bump()
print(a.version)`,ex:[
pick("What does this print?",`class Jar:
    def __init__(self):
        self.treats = 5

    def eat(self):
        self.treats -= 1

j = Jar()
j.eat()
j.eat()
print(j.treats)`,["3","5","4"],"It starts at 5 and loses 1 each time."),
fix("This crashes because something's missing from the brackets. Fix it.",`class Cat:
    def speak():
        print("Meow")

c = Cat()
c.speak()`,"Meow",`class Cat:
    def speak(self):
        print("Meow")

c = Cat()
c.speak()`,"Every method takes self first."),
write("Add a method called seconds that returns frames divided by 24.",`class Shot:
    def __init__(self, frames):
        self.frames = frames

    # your method here

s = Shot(48)
print(s.seconds())`,"2.0",`class Shot:
    def __init__(self, frames):
        self.frames = frames

    def seconds(self):
        return self.frames / 24

s = Shot(48)
print(s.seconds())`,"def seconds(self): then return self.frames / 24",{alt:["Shot(48)","Shot(12)","0.5"]})]},

{id:"rename",u:10,t:"Rename a pile of files",text:`<p>A real one. You've got messy file names and want tidy ones.</p><p>Here it only prints the new names. That's a good habit in real life too: print first, and only rename once it looks right.</p>`,
eg:`files = ["Final Shot.MOV", "New Edit.MOV"]
for old in files:
    new = old.lower().replace(" ", "_")
    print(old, "->", new)`,ex:[
pick("What's the first name this prints?",`for f in ["Test A.EXR"]:
    print(f.lower().replace(" ", "-"))`,["test-a.exr","Test-A.EXR","test_a.exr"],"Lower case first, then the space becomes a dash."),
fix("The names should end in .png, not .jpg. Fix it.",`files = ["cat.jpg", "dog.jpg"]
for f in files:
    print(f.replace(".png", ".jpg"))`,"cat.png\ndog.png",`files = ["cat.jpg", "dog.jpg"]
for f in files:
    print(f.replace(".jpg", ".png"))`,"What you're looking for comes first, what you want comes second."),
write("Print each name with a number in front, like 01_beach. Start at 1.",`names = ["beach", "city", "forest"]
n = 1
`,"01_beach\n02_city\n03_forest",`names = ["beach", "city", "forest"]
n = 1
for name in names:
    print(f"{n:02d}_{name}")
    n += 1`,"f\"{n:02d}_{name}\", then add 1 to n.",{must:[has(/for\s/,"Use a loop.")]})]},
{id:"version",u:10,t:"Version up",text:`<p>Take <b>v003</b> and work out <b>v004</b>. You split the name up, turn the number part into a real number, add 1 and put it back together.</p><p><code>text[1:]</code> means "everything after the first character", so it drops the v.</p>`,
eg:`v = "v003"
number = int(v[1:])
number += 1
print(f"v{number:03d}")`,ex:[
pick("What does this print?",`v = "v012"
print(int(v[1:]))`,["12","012","v012"],"The v is cut off and int() drops the zero in front."),
order("Put these in order. It should print v010.",`v = "v009"`,`number = int(v[1:])`,`number += 1`,`print(f"v{number:03d}")`),
write("Print the next version of this file name.",`file = "sh010_comp_v007"
`,"sh010_comp_v008",`file = "sh010_comp_v007"
parts = file.split("_")
number = int(parts[2][1:]) + 1
print(f"{parts[0]}_{parts[1]}_v{number:03d}")`,"Split on _, the version is parts[2]. Drop its v with [1:].",{alt:["v007","v099","sh010_comp_v100"]})]},
{id:"missing",u:10,t:"Find what's missing",text:`<p>Which frames didn't render? Go through every number that <b>should</b> be there and check whether it is.</p><p><code>in</code> asks "is this in the list?" and <code>not in</code> asks the opposite.</p>`,
eg:`rendered = [1001, 1002, 1004]
for f in range(1001, 1005):
    if f not in rendered:
        print("Missing", f)`,ex:[
pick("What does this print?",`have = ["a", "c"]
for x in ["a", "b", "c"]:
    if x not in have:
        print(x)`,["b","a, then c","a"],"b is the only one that isn't in have."),
fix("This prints the frames we do have. It should print only 3. Fix it.",`have = [1, 2, 4]
for f in range(1, 5):
    if f in have:
        print(f)`,"3",`have = [1, 2, 4]
for f in range(1, 5):
    if f not in have:
        print(f)`,"One word is missing."),
write("Print who hasn't replied.",`team = ["Ana", "Bo", "Cy", "Di"]
replied = ["Bo", "Di"]
`,"Ana\nCy",`team = ["Ana", "Bo", "Cy", "Di"]
replied = ["Bo", "Di"]
for person in team:
    if person not in replied:
        print(person)`,"Loop through team, check against replied.",{must:[has(/for\s/,"Use a loop.")],alt:["[\"Bo\", \"Di\"]","[\"Ana\"]","Bo\nCy\nDi"]})]},
{id:"sheet",u:10,t:"Clean up a spreadsheet",text:`<p>A spreadsheet saved as CSV is only text with commas in it. So everything you know already works on it.</p><p>There's a pretend one in here called <b>hours.csv</b>. Each line is a name and some hours, and some of the hours are blank.</p>`,
eg:`with open("hours.csv") as f:
    for line in f:
        name, hours = line.strip().split(",")
        print(name, "did", hours)`,ex:[
pick("What does this print?",`line = "Ana,8"
name, hours = line.split(",")
print(hours)`,["8","Ana","Ana,8"],"The split gives two bits, and each goes into its own name."),
fix("This crashes on the blank line. It should print 12. Fix the if.",`rows = ["Ana,8", "Bo,", "Cy,4"]
total = 0
for row in rows:
    name, hours = row.split(",")
    if hours == "":
        total += int(hours)
print(total)`,"12",`rows = ["Ana,8", "Bo,", "Cy,4"]
total = 0
for row in rows:
    name, hours = row.split(",")
    if hours != "":
        total += int(hours)
print(total)`,"You want to add it when it's not blank."),
write("Read hours.csv and print the name of anyone with blank hours.","","Bo\nEve",`with open("hours.csv") as f:
    for line in f:
        name, hours = line.strip().split(",")
        if hours == "":
            print(name)`,"Start from the example and put an if inside the loop.",{must:[has(/open\s*\(/,"Open hours.csv first.")]})]}
];
const FILES={"shots.txt":"sh010\nsh020\nsh030\n","hours.csv":"Ana,8\nBo,\nCy,4\nDi,7\nEve,\n"};
// Bug hunt: [unit, code, number of the broken line counting from 0, why]
const BUGS=[
[0,`name = "Mo"\nprint(Name)`,1,"Capitals count. The variable is name, not Name."],
[0,`snack = "toast"\npirnt(snack)`,1,"It should be print. One swapped letter is enough to break it."],
[1,`n = 4\nif n > 3\n    print("Big")`,1,"The if line needs a colon."],
[1,`n = 4\nif n == 4:\nprint("Four")`,2,"The print needs an indent."],
[1,`n = 4\nif n = 4:\n    print("Four")`,1,"One = stores. You need == to ask."],
[1,`n = 4\nif n > 5:\n    print("Big")\nelse n < 5:\n    print("Small")`,3,"else never has a question."],
[1,`t = 30\nif t > 25:\n    print("Hot")\nelse if t > 10:\n    print("Mild")`,3,"In Python it's elif."],
[2,`n = 5\nif n > 1 and < 9:\n    print("Yes")`,1,"Both sides need a full question: n > 1 and n < 9."],
[2,`day = "Mon"\nif day == "Sat" or "Sun":\n    print("Weekend")`,1,"That's always true. Write day == \"Sun\" on the right."],
[3,`for i in range(3)\n    print(i)`,0,"for lines need a colon too."],
[3,`total = 0\nfor i in range(3):\n    total = 0\n    total += i\nprint(total)`,2,"This puts the total back to 0 every time round."],
[3,`n = 3\nwhile n > 0:\n    print(n)\n    n += 1`,3,"n goes up, so it never gets to 0. It should be n -= 1."],
[4,`pets = ["cat", "dog"]\nprint(pets[2])`,1,"Two things means numbers 0 and 1. There's no 2."],
[4,`pets = ["cat"]\npets.add("dog")\nprint(pets)`,1,"Lists use append."],
[5,`n = 3\nprint("Take {n}")`,1,"It needs an f before the quotes."],
[6,`def double(n):\n    n * 2\n\nprint(double(4))`,1,"There's no return, so you get None."],
[6,`def hi(name):\n    print("Hi", name)\n\nhi()`,3,"hi wants a name and didn't get one."],
[7,`ages = {"Tom": 4}\nprint(ages["tom"])`,1,"The key is Tom with a capital T."],
[9,`class Cat:\n    def speak():\n        print("Meow")\n\nCat().speak()`,1,"Methods need self in the brackets."]
];
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
// What does it print?: [unit, function that makes a fresh bit of code]. The app runs it to get the right answer.
const GUESS=[
[0,()=>`a = ${R(2,9)}\nb = ${R(2,9)}\nprint(a * b)`],
[0,()=>`print(${R(7,20)} % ${R(3,5)})`],
[1,()=>`n = ${R(1,10)}\nif n > 5:\n    print("big")\nelse:\n    print("small")`],
[1,()=>`n = ${R(4,6)}\nif n >= 5:\n    print("yes")\nelse:\n    print("no")`],
[1,()=>`t = ${R(0,35)}\nif t > 25:\n    print("hot")\nelif t > 12:\n    print("mild")\nelse:\n    print("cold")`],
[2,()=>`n = ${R(1,14)}\nif n > 3 and n < 10:\n    print("in")\nelse:\n    print("out")`],
[2,()=>`a = ${["True","False"][R(0,1)]}\nb = ${["True","False"][R(0,1)]}\nif a or b:\n    print("yes")\nelse:\n    print("no")`],
[3,()=>`total = 0\nfor i in range(${R(2,5)}):\n    total += ${R(2,5)}\nprint(total)`],
[3,()=>`n = ${R(5,12)}\nwhile n > 3:\n    n -= 2\nprint(n)`],
[4,()=>`nums = [${R(1,9)}, ${R(1,9)}, ${R(1,9)}]\nprint(nums[${R(0,2)}])`],
[4,()=>`count = 0\nfor n in [${R(1,9)}, ${R(1,9)}, ${R(1,9)}]:\n    if n > 4:\n        count += 1\nprint(count)`],
[5,()=>`v = ${R(1,40)}\nprint(f"v{v:03d}")`],
[6,()=>`def f(n):\n    return n + ${R(1,5)}\n\nprint(f(${R(1,9)}) * 2)`],
[7,()=>`d = {"a": ${R(1,9)}, "b": ${R(1,9)}}\nprint(d["${["a","b"][R(0,1)]}"])`]
];
const CHEAT=[
["Print and variables",`name = "Mo"      # text needs quotes
age = 4          # numbers don't
print(name, age)`],
["Input",`name = input("Name? ")
age = int(input("Age? "))   # int() makes it a number`],
["If, elif, else",`if n > 10:
    print("big")
elif n > 5:
    print("medium")
else:
    print("small")`],
["Comparing",`==   same as
!=   not the same as
>    more than        <    less than
>=   that or more     <=   that or less
and  both             or   at least one
not  the opposite     in   is it in there?`],
["Loops",`for i in range(3):       # 0, 1, 2
for i in range(1, 4):    # 1, 2, 3
for shot in shots:       # each one in a list
while n > 0:             # until it's not true`],
["Lists",`shots = ["a", "b"]
shots[0]          # first
shots[-1]         # last
shots.append("c")
len(shots)        # how many`],
["Text",`f"{shot}_v{n:03d}"      # sh010_v007
text.lower()   text.upper()
text.strip()             # spaces off the ends
text.replace(" ", "_")
text.split("_")          # into a list`],
["Functions",`def add(a, b):
    return a + b

print(add(2, 3))`],
["Dictionaries",`ages = {"Tom": 4}
ages["Tom"]          # look up
ages["Jess"] = 7     # add
ages.get("Rex", 0)   # 0 if missing
for name, age in ages.items():`],
["Files and errors",`with open("notes.txt") as f:
    for line in f:
        print(line.strip())

try:
    n = int(text)
except ValueError:
    print("Not a number")`],
["Classes",`class Cat:
    def __init__(self, name):
        self.name = name

    def speak(self):
        print(self.name, "says meow")

Cat("Tom").speak()`]
];
