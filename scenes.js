/* Pictorial scenes. Each concept: parts[] -> {n part name, t real-world story, b boxes 'id:Label:kind', c code, s steps}
   kinds: row (indexed slots), stack (bottom-up pile), queue (front on left), kv (key -> value), set, lane (free area)
   step: 'caption~box=item,item;box2=item~codeLines~console'   item prefixes: * highlight, - gone/garbage */
window.SC={
'Collections in C#':[
{n:'List',t:'A shopping cart keeps items in the order you add them, and you can reach any item by its position.',b:['cart:Cart  List<string>:row'],c:`
var cart = new List<string>();
cart.Add("Pen");
cart.Add("Book");
cart.Add("Bag");
cart.Insert(1, "Ink");
Console.WriteLine(cart[2]);
cart.Remove("Pen");
Console.WriteLine(cart.Count);`,s:['An empty List is created. Behind it sits an array that grows when full.~cart=~1','Add puts "Pen" at the end, index 0.~cart=*Pen~2','"Book" goes to index 1.~cart=Pen,*Book~3','"Bag" goes to index 2.~cart=Pen,Book,*Bag~4','Insert(1) shifts Book and Bag right to make room for "Ink".~cart=Pen,*Ink,Book,Bag~5','cart[2] jumps straight to index 2: O(1).~cart=Pen,Ink,*Book,Bag~6~Book','Remove finds "Pen" and shifts everything left.~cart=Ink,Book,Bag~7','Count is now 3.~cart=Ink,Book,Bag~8~3']},
{n:'Dictionary',t:'A product catalogue: scan a barcode (key) and instantly get the product (value), no searching.',b:['cat:Catalogue  Dictionary<string,decimal>:kv'],c:`
var price = new Dictionary<string, decimal>();
price["PEN"] = 10;
price["BOOK"] = 250;
price["BAG"] = 899;
Console.WriteLine(price["BOOK"]);
price["PEN"] = 12;
bool found = price.TryGetValue("CUP", out var p);
Console.WriteLine(found);`,s:['Empty dictionary. Each key is hashed to find its bucket.~cat=~1','PEN → 10 stored.~cat=*PEN→10~2','BOOK → 250 stored.~cat=PEN→10,*BOOK→250~3','BAG → 899 stored.~cat=PEN→10,BOOK→250,*BAG→899~4','Lookup by key: hash "BOOK", jump to its bucket, done.~cat=PEN→10,*BOOK→250,BAG→899~5~250','Same key again overwrites the value. Keys are unique.~cat=*PEN→12,BOOK→250,BAG→899~6','TryGetValue("CUP") finds nothing and returns false, no exception.~cat=PEN→12,BOOK→250,BAG→899~7-8~False']},
{n:'HashSet',t:'Coupon codes that have already been used: each code can appear only once.',b:['used:Used coupons  HashSet<string>:set'],c:`
var used = new HashSet<string>();
used.Add("DIWALI50");
used.Add("NEW10");
bool added = used.Add("DIWALI50");
Console.WriteLine(added);
Console.WriteLine(used.Contains("NEW10"));`,s:['Empty set.~used=~1','DIWALI50 added.~used=*DIWALI50~2','NEW10 added.~used=DIWALI50,*NEW10~3','Adding DIWALI50 again: it is already there, so nothing changes.~used=*DIWALI50,NEW10~4','Add returned false: duplicate rejected.~used=DIWALI50,NEW10~5~False','Contains is a fast hash lookup.~used=DIWALI50,*NEW10~6~True']},
{n:'Queue',t:'A bank counter: the first customer to arrive is the first one served (FIFO).',b:['q:Waiting line  Queue<string>:queue','desk:Counter:lane'],c:`
var line = new Queue<string>();
line.Enqueue("Asha");
line.Enqueue("Ravi");
line.Enqueue("Meera");
string next = line.Dequeue();
Console.WriteLine($"Serving {next}");
Console.WriteLine(line.Peek());`,s:['The counter is open, nobody waiting.~q=;desk=~1','Asha joins at the back.~q=*Asha;desk=~2','Ravi joins behind her.~q=Asha,*Ravi;desk=~3','Meera joins at the back.~q=Asha,Ravi,*Meera;desk=~4','Dequeue takes from the FRONT: Asha walks to the counter.~q=Ravi,Meera;desk=*Asha~5','She is served first because she came first.~q=Ravi,Meera;desk=Asha~6~Serving Asha','Peek looks at who is next without removing them.~q=*Ravi,Meera;desk=Asha~7~Ravi']},
{n:'Stack',t:'A pile of plates, or the browser Back button: the last one placed is the first one taken (LIFO).',b:['pile:Plates  Stack<string>:stack','hand:In hand:lane'],c:`
var history = new Stack<string>();
history.Push("Home");
history.Push("Products");
history.Push("Cart");
string back = history.Pop();
Console.WriteLine($"Left {back}");
Console.WriteLine(history.Peek());`,s:['Empty pile.~pile=;hand=~1','Push "Home" onto the pile.~pile=*Home;hand=~2','"Products" goes on top.~pile=Home,*Products;hand=~3','"Cart" goes on top.~pile=Home,Products,*Cart;hand=~4','Pop takes from the TOP: Cart comes off first.~pile=Home,Products;hand=*Cart~5','Last in, first out.~pile=Home,Products;hand=Cart~6~Left Cart','Peek shows the new top: Products.~pile=Home,*Products;hand=Cart~7~Products']}],

'Stack and Heap Memory':[
{n:'Values vs objects',t:'Sticky notes on a desk (stack) vs boxes in a warehouse (heap).',b:['st:Stack (desk notes):stack','hp:Heap (warehouse):lane'],c:`
void PlaceOrder()
{
    int qty = 2;
    int copy = qty;
    var order = new Order { Total = 500 };
    var same = order;
    same.Total = 450;
}
class Order { public decimal Total; }`,s:['PlaceOrder is called: a fresh frame starts on the stack.~st=*PlaceOrder frame;hp=~1','qty = 2 is written straight onto the stack.~st=PlaceOrder frame,*qty 2;hp=~3','copy gets its OWN copy of the value.~st=PlaceOrder frame,qty 2,*copy 2;hp=~4','new Order puts the object in the heap.~st=PlaceOrder frame,qty 2,copy 2;hp=*Order Total 500~5','order on the stack holds only the address.~st=PlaceOrder frame,qty 2,copy 2,*order → Order;hp=Order Total 500~5','same copies the address, not the object.~st=PlaceOrder frame,qty 2,copy 2,order → Order,*same → Order;hp=Order Total 500~6','Changing through same changes the one shared object.~st=PlaceOrder frame,qty 2,copy 2,order → Order,same → Order;hp=*Order Total 450~7','Method ends: the whole frame is popped instantly.~st=;hp=-Order Total 450~8','Nothing points to the Order now, so the GC will reclaim it later.~st=;hp=~8']}],

'Boxing and Unboxing':[
{n:'Box and unbox',t:'Putting a coin in a gift box: the box needs warehouse space, and opening it gives you a copy of the coin.',b:['st:Stack:stack','hp:Heap:lane'],c:`
int coins = 50;
object box = coins;
coins = 70;
int back = (int)box;
Console.WriteLine($"{coins} {back}");`,s:['coins = 50 lives on the stack.~st=*coins 50;hp=~1','Assigning to object: a box is allocated on the heap and 50 is copied in.~st=coins 50;hp=*box[50]~2','box on the stack points to it.~st=coins 50,*box → box[50];hp=box[50]~2','Changing coins does not touch the box: it holds its own copy.~st=*coins 70,box → box[50];hp=box[50]~3','Unboxing copies the value back out.~st=coins 70,box → box[50],*back 50;hp=box[50]~4','Two different numbers.~st=coins 70,box → box[50],back 50;hp=box[50]~5~70 50']}],

'Data Types':[
{n:'Value type',t:'Photocopying a form: each copy is independent.',b:['st:Stack:stack'],c:`
int a = 5;
int b = a;
b = 9;
Console.WriteLine(a);`,s:['a holds 5 directly.~st=*a 5~1','b = a copies the value.~st=a 5,*b 5~2','Changing b leaves a alone.~st=a 5,*b 9~3','a is still 5.~st=*a 5,b 9~4~5']},
{n:'Reference type',t:'Sharing a Google Doc link: two links, one document.',b:['st:Stack:stack','hp:Heap:lane'],c:`
var c1 = new Customer { Name = "Asha" };
var c2 = c1;
c2.Name = "Ravi";
Console.WriteLine(c1.Name);
class Customer { public string Name = ""; }`,s:['The object goes on the heap.~st=;hp=*Customer Asha~1','c1 holds its address.~st=*c1 → Customer;hp=Customer Asha~1','c2 = c1 copies the address only.~st=c1 → Customer,*c2 → Customer;hp=Customer Asha~2','Editing through c2 edits the one object.~st=c1 → Customer,c2 → Customer;hp=*Customer Ravi~3','So c1 sees the change.~st=*c1 → Customer,c2 → Customer;hp=Customer Ravi~4~Ravi']}],

'Loops (While, Do While, For)':[
{n:'for',t:'Packing 3 delivery boxes: you know the count up front.',b:['todo:To pack:queue','done:Packed:row'],c:`
string[] orders = { "A101", "A102", "A103" };
for (int i = 0; i < orders.Length; i++)
{
    Console.WriteLine($"Packing {orders[i]}");
}
Console.WriteLine("All packed");`,s:['Three orders wait.~todo=A101,A102,A103;done=~1','i = 0, check 0 < 3: true.~todo=*A101,A102,A103;done=~2','Pack orders[0].~todo=A102,A103;done=*A101~4~Packing A101','i++ → 1, check 1 < 3: true. Pack orders[1].~todo=A103;done=A101,*A102~2,4~Packing A102','i++ → 2, check 2 < 3: true. Pack orders[2].~todo=;done=A101,A102,*A103~2,4~Packing A103','i++ → 3, check 3 < 3: false. Exit the loop.~todo=;done=A101,A102,A103~2','Code after the loop runs.~todo=;done=A101,A102,A103~6~All packed']},
{n:'while',t:'Keep checking if a payment cleared: you do not know how many checks it takes.',b:['chk:Checks made:row','st:Payment status:lane'],c:`
string status = "Pending";
int checks = 0;
while (status == "Pending")
{
    checks++;
    status = checks == 3 ? "Paid" : "Pending";
}
Console.WriteLine($"{status} after {checks} checks");`,s:['Status starts Pending.~chk=;st=*Pending~1-2','Condition checked BEFORE each pass: Pending, so enter.~chk=;st=Pending~3','Check #1: still pending.~chk=*check 1;st=Pending~5-6','Check #2: still pending.~chk=check 1,*check 2;st=Pending~5-6','Check #3: paid!~chk=check 1,check 2,*check 3;st=*Paid~5-6','Condition false, loop ends.~chk=check 1,check 2,check 3;st=Paid~3~Paid after 3 checks']},
{n:'do-while',t:'Ask for an OTP at least once, and ask again while it is wrong.',b:['tries:Attempts:row'],c:`
string[] typed = { "1111", "4821" };
int i = 0; string otp;
do
{
    otp = typed[i++];
    Console.WriteLine($"Entered {otp}");
} while (otp != "4821");
Console.WriteLine("Verified");`,s:['The body runs FIRST, no check yet.~tries=~3-4','First attempt: 1111.~tries=*1111~5-6~Entered 1111','Now check: 1111 != 4821, so repeat.~tries=1111~7','Second attempt: 4821.~tries=1111,*4821~5-6~Entered 4821','Check: correct, exit.~tries=1111,4821~7','Done.~tries=1111,4821~8~Verified']},
{n:'foreach',t:'Total a cart by visiting every item once.',b:['cart:Cart:row','sum:Running total:lane'],c:`
var prices = new List<decimal> { 10, 250, 899 };
decimal total = 0;
foreach (var p in prices)
{
    total += p;
}
Console.WriteLine(total);`,s:['The list and total = 0.~cart=10,250,899;sum=*total 0~1-2','foreach gets an enumerator and moves to item 1.~cart=*10,250,899;sum=total 0~3','total = 10.~cart=*10,250,899;sum=*total 10~5','MoveNext → 250. total = 260.~cart=10,*250,899;sum=*total 260~3,5','MoveNext → 899. total = 1159.~cart=10,250,*899;sum=*total 1159~3,5','MoveNext returns false: loop ends.~cart=10,250,899;sum=total 1159~7~1159']}],

'Statement (Break, Continue, Goto)':[
{n:'continue and break',t:'A conveyor belt of parcels: skip damaged ones, stop when the truck is full.',b:['belt:Conveyor:queue','truck:Truck (max 2):row','bin:Skipped:set'],c:`
string[] parcels = { "P1", "P2-damaged", "P3", "P4" };
var truck = new List<string>();
foreach (var p in parcels)
{
    if (p.EndsWith("damaged")) continue;
    if (truck.Count == 2) break;
    truck.Add(p);
}
Console.WriteLine(string.Join(",", truck));`,s:['Parcels on the belt.~belt=P1,P2-damaged,P3,P4;truck=;bin=~1-2','P1 is fine, load it.~belt=P2-damaged,P3,P4;truck=*P1;bin=~7','P2 is damaged: continue skips to the next parcel.~belt=P3,P4;truck=P1;bin=*P2-damaged~5','P3 is fine, load it.~belt=P4;truck=P1,*P3;bin=P2-damaged~7','P4: truck already holds 2, so break leaves the loop.~belt=*P4;truck=P1,P3;bin=P2-damaged~6','After the loop.~belt=P4;truck=P1,P3;bin=P2-damaged~9~P1,P3']}],

'Functions':[
{n:'Call stack',t:'Each method call is a new sheet on a stack of paper; finishing tears it off.',b:['cs:Call stack:stack'],c:`
static void Main()
{
    decimal bill = Total(100, 2);
    Console.WriteLine(bill);
}
static decimal Total(decimal price, int qty)
    => WithTax(price * qty);
static decimal WithTax(decimal amt) => amt * 1.18m;`,s:['Main starts: first frame.~cs=*Main~1','Main calls Total: a new frame on top.~cs=Main,*Total price 100 qty 2~3,7','Total calls WithTax(200).~cs=Main,Total price 100 qty 2,*WithTax amt 200~8,9','WithTax returns 236 and its frame is removed.~cs=Main,*Total returns 236~9','Total returns 236 to Main.~cs=*Main bill 236~3','Main prints.~cs=Main bill 236~4~236']}],

'Call by Value and Call by Reference':[
{n:'by value vs ref',t:'Giving someone a photocopy vs giving them your original notebook.',b:['caller:Caller (Main):lane','m:Inside method:lane'],c:`
int stock = 10;
Reduce(stock);
Console.WriteLine(stock);
ReduceRef(ref stock);
Console.WriteLine(stock);
static void Reduce(int s) { s -= 3; }
static void ReduceRef(ref int s) { s -= 3; }`,s:['stock = 10 in Main.~caller=*stock 10;m=~1','Reduce gets a COPY.~caller=stock 10;m=*s 10 (copy)~2,6','The copy changes to 7.~caller=stock 10;m=*s 7 (copy)~6','The copy is thrown away; Main still has 10.~caller=*stock 10;m=~3~10','ReduceRef gets an alias to the real variable.~caller=stock 10;m=*s → stock~4,7','Writing s writes stock.~caller=*stock 7;m=s → stock~7','Main sees 7.~caller=stock 7;m=~5~7']}],

'String':[
{n:'Immutability',t:'Strings are printed labels: to change one you print a new label.',b:['var:Variable:lane','hp:Heap:lane'],c:`
string s = "Order";
s += " #42";
s = s.ToUpper();
var sb = new StringBuilder("Order");
sb.Append(" #42");`,s:['"Order" is created on the heap.~var=*s;hp=*Order~1','+= makes a BRAND NEW string; the old one is left behind.~var=s;hp=-Order,*Order #42~2','ToUpper makes another new string.~var=s;hp=-Order,-Order #42,*ORDER #42~3','Old strings are garbage now.~var=s;hp=ORDER #42~3','StringBuilder keeps ONE buffer.~var=s,*sb;hp=ORDER #42,*buffer Order~4','Append edits the same buffer, no new string.~var=s,sb;hp=ORDER #42,*buffer Order #42~5']}],

'Static Keyword':[
{n:'Shared counter',t:'One visitor counter on the shop door, shared by every visitor.',b:['cls:Class Visitor (one copy):lane','objs:Objects:row'],c:`
class Visitor
{
    public static int Count;
    public string Name;
    public Visitor(string n) { Name = n; Count++; }
}
new Visitor("Asha");
new Visitor("Ravi");
Console.WriteLine(Visitor.Count);`,s:['The static field lives with the class, created once.~cls=*Count 0;objs=~3','Asha arrives: her own Name, the shared Count goes up.~cls=*Count 1;objs=*Asha~7','Ravi arrives: separate object, same Count.~cls=*Count 2;objs=Asha,*Ravi~8','Read through the class name.~cls=*Count 2;objs=Asha,Ravi~9~2']}],

'Exception Handling':[
{n:'Unwinding',t:'A problem on the factory floor is passed up to the supervisor who knows how to handle it.',b:['cs:Call stack:stack','log:Handled by:lane'],c:`
try { Checkout(); }
catch (Exception ex) { Console.WriteLine($"Sorry: {ex.Message}"); }
finally { Console.WriteLine("Cart saved"); }

void Checkout() => Charge();
void Charge() => throw new Exception("Card declined");`,s:['Main enters try.~cs=*Main (try);log=~1','Checkout is called.~cs=Main (try),*Checkout;log=~1,5','Charge is called.~cs=Main (try),Checkout,*Charge;log=~5,6','Charge throws: Card declined.~cs=Main (try),Checkout,*Charge throws;log=~6','No catch in Charge: its frame is removed.~cs=Main (try),*Checkout;log=~6','No catch in Checkout either: removed.~cs=*Main (try);log=~5','Main\'s catch matches and handles it.~cs=Main (catch);log=*catch Exception~2~Sorry: Card declined','finally always runs.~cs=Main;log=catch Exception,*finally~3~Cart saved']}],

'Multicast Delegates':[
{n:'Invocation list',t:'One "order saved" announcement over the office speaker, heard by three teams.',b:['list:Invocation list:row','ran:Ran:row'],c:`
Action<int> onSaved = null;
onSaved += id => Console.WriteLine($"Email {id}");
onSaved += id => Console.WriteLine($"Stock {id}");
onSaved += id => Console.WriteLine($"Audit {id}");
onSaved(42);`,s:['The delegate starts empty.~list=;ran=~1','+= adds Email.~list=*Email;ran=~2','+= adds Stock.~list=Email,*Stock;ran=~3','+= adds Audit.~list=Email,Stock,*Audit;ran=~4','Invoke: Email runs first.~list=*Email,Stock,Audit;ran=*Email~5~Email 42','Then Stock.~list=Email,*Stock,Audit;ran=Email,*Stock~5~Stock 42','Then Audit, in the order they were added.~list=Email,Stock,*Audit;ran=Email,Stock,*Audit~5~Audit 42']}],

'Events in C# with Examples':[
{n:'Publish and subscribe',t:'A YouTube channel: subscribers sign up once, then get every new video.',b:['pub:Channel (publisher):lane','subs:Subscribers:row','got:Notified:row'],c:`
var channel = new Channel();
channel.Uploaded += t => Console.WriteLine($"Asha watches {t}");
channel.Uploaded += t => Console.WriteLine($"Ravi saves {t}");
channel.Upload("C# Events");
class Channel {
    public event Action<string> Uploaded;
    public void Upload(string t) => Uploaded?.Invoke(t);
}`,s:['A channel with an Uploaded event.~pub=*Channel;subs=;got=~1,6','Asha subscribes with +=.~pub=Channel;subs=*Asha;got=~2','Ravi subscribes.~pub=Channel;subs=Asha,*Ravi;got=~3','A video is uploaded: the channel raises the event.~pub=*Upload C# Events;subs=Asha,Ravi;got=~4,7','Asha\'s handler runs.~pub=Upload C# Events;subs=Asha,Ravi;got=*Asha~7~Asha watches C# Events','Ravi\'s handler runs. The channel never knew who they were.~pub=Upload C# Events;subs=Asha,Ravi;got=Asha,*Ravi~7~Ravi saves C# Events']}],

'Lambda Expressions':[
{n:'LINQ pipeline',t:'A sorting line in a warehouse: filter out what you do not need, then repackage the rest.',b:['src:All orders:row','f:Where total > 500:row','m:Select name:row'],c:`
var orders = new[] { ("Asha", 900), ("Ravi", 300), ("Meera", 1200) };
var big = orders
    .Where(o => o.Item2 > 500)
    .Select(o => o.Item1);
foreach (var n in big) Console.WriteLine(n);`,s:['Three orders.~src=Asha 900,Ravi 300,Meera 1200;f=;m=~1','Nothing runs yet: LINQ is lazy until you loop.~src=Asha 900,Ravi 300,Meera 1200;f=;m=~2-4','foreach pulls the first item: 900 > 500, passes.~src=Ravi 300,Meera 1200;f=*Asha 900;m=~3,5','Select keeps just the name.~src=Ravi 300,Meera 1200;f=;m=*Asha~4~Asha','Ravi 300 fails the filter and is dropped.~src=Meera 1200;f=-Ravi 300;m=Asha~3','Meera 1200 passes, becomes "Meera".~src=;f=;m=Asha,*Meera~3-4~Meera']}],

'Async and Await in C#':[
{n:'Restaurant token',t:'Order food, get a token, sit down. The waiter is free to serve others until your food is ready.',b:['th:Waiter (thread):lane','wait:Kitchen (I/O in progress):lane','out:Done:row'],c:`
async Task ServeAsync()
{
    Console.WriteLine("Order taken");
    string food = await kitchen.CookAsync("Biryani");
    Console.WriteLine($"Served {food}");
}
var t = ServeAsync();
Console.WriteLine("Waiter helps next table");`,s:['The thread runs ServeAsync normally at first.~th=*ServeAsync;wait=;out=~1-3~Order taken','await: cooking takes time. The task is handed to the kitchen.~th=ServeAsync;wait=*CookAsync Biryani;out=~4','The thread is RELEASED and goes back to the caller.~th=*Next table;wait=CookAsync Biryani;out=~7-8~Waiter helps next table','Nobody stands waiting while the food cooks.~th=Next table;wait=*CookAsync Biryani;out=~4','Food ready: the continuation is scheduled.~th=;wait=;out=*Biryani~4','A free thread resumes the method after the await.~th=*ServeAsync (resumed);wait=;out=Biryani~5~Served Biryani']}],

'How to Execute Multiple Tasks in C#':[
{n:'One by one vs WhenAll',t:'Loading a dashboard: fetch sales, orders and stock at the same time instead of one after another.',b:['run:Running now:lane','done:Finished:row','clock:Elapsed:lane'],c:`
var sales  = api.GetSalesAsync();    // 1s
var orders = api.GetOrdersAsync();   // 2s
var stock  = api.GetStockAsync();    // 1.5s
await Task.WhenAll(sales, orders, stock);
Console.WriteLine("Dashboard ready");`,s:['All three calls start immediately, without awaiting each.~run=*Sales,*Orders,*Stock;done=;clock=0s~1-3','WhenAll waits for every task.~run=Sales,Orders,Stock;done=;clock=0s~4','At 1s Sales finishes.~run=Orders,Stock;done=*Sales;clock=*1s~4','At 1.5s Stock finishes.~run=Orders;done=Sales,*Stock;clock=*1.5s~4','At 2s Orders finishes: all done.~run=;done=Sales,Stock,*Orders;clock=*2s~4','Total 2s (the slowest), not 4.5s.~run=;done=Sales,Stock,Orders;clock=2s~5~Dashboard ready']}],

'Asynchronous Streams in C#':[
{n:'Producer and consumer',t:'A conveyor sushi belt: you eat each plate as it arrives, not after the chef makes them all.',b:['chef:Producer:lane','belt:Arriving:queue','eat:Consumed:row'],c:`
await foreach (var plate in Kitchen())
    Console.WriteLine($"Eating {plate}");

async IAsyncEnumerable<string> Kitchen()
{
    foreach (var p in new[] { "Salmon", "Tuna" })
    { await Task.Delay(500); yield return p; }
}`,s:['await foreach asks for the first item.~chef=;belt=;eat=~1','The producer works (500 ms).~chef=*Making Salmon;belt=;eat=~7','yield return sends Salmon.~chef=;belt=*Salmon;eat=~7','The consumer handles it right away.~chef=;belt=;eat=*Salmon~2~Eating Salmon','The producer makes the next one.~chef=*Making Tuna;belt=;eat=Salmon~7','Tuna arrives and is eaten.~chef=;belt=;eat=Salmon,*Tuna~2~Eating Tuna']}],

'Class and Objects in C#':[
{n:'Blueprint to objects',t:'One house blueprint, many real houses, each with its own paint colour.',b:['bp:Class Car (blueprint):lane','hp:Objects on the heap:row'],c:`
class Car
{
    public string Color;
    public void Honk() => Console.WriteLine($"{Color} car: beep");
}
var c1 = new Car { Color = "Red" };
var c2 = new Car { Color = "Blue" };
c1.Honk();`,s:['The class describes fields and methods. No car exists yet.~bp=*Color + Honk();hp=~1-5','new builds a real object from the blueprint.~bp=Color + Honk();hp=*Car Red~6','Another object, with its own data.~bp=Color + Honk();hp=Car Red,*Car Blue~7','The method runs on c1\'s data.~bp=Color + Honk();hp=*Car Red,Car Blue~8~Red car: beep']}],

'Encapsulation in C#':[
{n:'Guarded balance',t:'An ATM: you cannot reach into the cash box, but the buttons check your balance first.',b:['out:Outside code:lane','obj:Wallet (private _balance):lane'],c:`
class Wallet
{
    private decimal _balance = 100;
    public bool Pay(decimal amt)
    {
        if (amt > _balance) return false;
        _balance -= amt; return true;
    }
}`,s:['_balance is private: outside code cannot touch it.~out=;obj=*_balance 100~3','Outside asks to Pay 30.~out=*Pay(30);obj=_balance 100~4','The rule checks 30 <= 100: allowed.~out=Pay(30);obj=_balance 100~6','Balance updated by the object itself.~out=*true;obj=*_balance 70~7','Pay 500 is requested.~out=*Pay(500);obj=_balance 70~4','The rule refuses: the balance is protected.~out=*false;obj=_balance 70~6']}],

'Inheritance in C#':[
{n:'Reuse from base',t:'A Manager is an Employee: same name and salary, plus a team.',b:['base:Employee members:row','der:Manager adds:row','obj:new Manager():lane'],c:`
class Employee
{
    public string Name;
    public decimal Salary;
}
class Manager : Employee { public int TeamSize; }
var m = new Manager { Name = "Asha", Salary = 90000, TeamSize = 6 };`,s:['Employee defines Name and Salary.~base=*Name,*Salary;der=;obj=~1-5','Manager inherits them and adds TeamSize.~base=Name,Salary;der=*TeamSize;obj=~6','A Manager object has ALL the members.~base=Name,Salary;der=TeamSize;obj=*Name Asha,*Salary 90000,*TeamSize 6~7']}],

'Polymorphism in C#':[
{n:'One call, many forms',t:'Pressing "Pay" works for UPI, card or wallet; each pays its own way.',b:['list:Payment[]:row','run:p.Pay() calls:lane'],c:`
Payment[] all = { new Upi(), new Card(), new Wallet() };
foreach (Payment p in all)
    Console.WriteLine(p.Pay());
abstract class Payment { public abstract string Pay(); }
class Upi : Payment { public override string Pay() => "UPI: scan QR"; }
class Card : Payment { public override string Pay() => "Card: enter OTP"; }
class Wallet : Payment { public override string Pay() => "Wallet: deduct"; }`,s:['Three objects, all held as Payment.~list=Upi,Card,Wallet;run=~1','p is a Upi: Upi.Pay runs.~list=*Upi,Card,Wallet;run=*Upi.Pay~3,5~UPI: scan QR','p is a Card: Card.Pay runs.~list=Upi,*Card,Wallet;run=*Card.Pay~3,6~Card: enter OTP','p is a Wallet: Wallet.Pay runs.~list=Upi,Card,*Wallet;run=*Wallet.Pay~3,7~Wallet: deduct']}],

'Interface in C#':[
{n:'Plug and socket',t:'A wall socket is a contract: any appliance with the right plug works.',b:['sock:INotifier contract:lane','impl:Plugged in:lane'],c:`
interface INotifier { void Send(string m); }
class Email : INotifier { public void Send(string m) => Console.WriteLine($"Email: {m}"); }
class Sms : INotifier { public void Send(string m) => Console.WriteLine($"SMS: {m}"); }
INotifier n = new Email();
n.Send("Order shipped");
n = new Sms();
n.Send("Order shipped");`,s:['The interface defines only the shape: Send(string).~sock=*Send(string);impl=~1','Email is plugged in.~sock=Send(string);impl=*Email~4','The same call goes to Email.~sock=Send(string);impl=*Email~5~Email: Order shipped','Swap in Sms. The calling code does not change.~sock=Send(string);impl=*Sms~6','Same call, different behaviour.~sock=Send(string);impl=*Sms~7~SMS: Order shipped']}],

'Garbage Collection in C#.NET':[
{n:'Generations',t:'Fresh milk is checked daily; things that last long are checked rarely.',b:['g0:Gen 0:set','g1:Gen 1:set','g2:Gen 2:set'],c:`
var config = LoadConfig();          // lives all app
for (int i = 0; i < 3; i++)
{
    var dto = new RequestDto();     // dies quickly
}
GC.Collect();`,s:['New objects start in Gen 0.~g0=*config,*dto1,*dto2,*dto3;g1=;g2=~1-5','Gen 0 collection: the DTOs are unreachable.~g0=config,-dto1,-dto2,-dto3;g1=;g2=~6','They are freed; config survives and is promoted.~g0=;g1=*config;g2=~6','Another collection: still alive, so it moves to Gen 2.~g0=;g1=;g2=*config~6','Gen 2 is checked rarely: long-lived objects cost little.~g0=;g1=;g2=config~']}],

'Private Constructors in C#':[
{n:'Singleton',t:'There is only one CEO: everyone talks to the same person.',b:['req:Requests:row','inst:Instances:lane'],c:`
class AppSettings
{
    private AppSettings() { }
    public static AppSettings Instance { get; } = new();
}
var a = AppSettings.Instance;
var b = AppSettings.Instance;`,s:['The private constructor blocks new from outside.~req=;inst=~3','The single instance is created once.~req=;inst=*Settings #1~4','a asks for it.~req=*a;inst=Settings #1~6','b gets the SAME object.~req=a,*b;inst=*Settings #1~7']}],

'ASP.NET Core Middleware':[
{n:'Checkpoints',t:'Airport security: every passenger passes the same checkpoints, in order, both on the way in and out.',b:['in:Request going in:row','ep:Endpoint:lane','out:Response coming back:row'],c:`
app.Use(async (ctx, next) => {
    Console.WriteLine("Log in");
    await next();
    Console.WriteLine("Log out");
});
app.UseAuthentication();
app.MapGet("/orders", () => "3 orders");`,s:['GET /orders arrives.~in=*GET /orders;ep=;out=~','The logger runs its BEFORE code.~in=*Logger;ep=;out=~2~Log in','await next() passes it on to auth.~in=Logger,*Auth;ep=;out=~3,6','The endpoint runs.~in=Logger,Auth;ep=*Handler;out=~7','The response travels back through auth.~in=Logger;ep=;out=*Auth~6','The logger runs its AFTER code.~in=;ep=;out=Auth,*Logger~4~Log out','The response leaves.~in=;ep=;out=Auth,Logger,*200 3 orders~']},
{n:'Short-circuit',t:'Security stops a passenger without a ticket: they never reach the gate.',b:['in:Request going in:row','ep:Endpoint:lane','out:Response:row'],c:`
app.Use(async (ctx, next) => {
    if (!ctx.Request.Headers.ContainsKey("X-Api-Key"))
    { ctx.Response.StatusCode = 401; return; }
    await next();
});
app.MapGet("/orders", () => "3 orders");`,s:['A request without an API key arrives.~in=*GET /orders;ep=;out=~','The middleware checks the header.~in=*Key check;ep=;out=~2','Missing, so it sets 401 and does NOT call next.~in=Key check;ep=;out=*401~3','The endpoint never runs.~in=;ep=-Handler;out=401~6']}],

'ASP.NET Core Request Processing Pipeline':[
{n:'Ordered pipeline',t:'A request passes each step in the order you registered them.',b:['p:Pipeline:row','r:Result:lane'],c:`
app.UseExceptionHandler("/error");
app.UseHttpsRedirection();
app.UseStaticFiles();
app.UseRouting();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();`,s:['GET /api/orders enters.~p=;r=*GET /api/orders~','The exception handler wraps everything below.~p=*Exception;r=GET /api/orders~1','HTTPS is ensured.~p=Exception,*HTTPS;r=GET /api/orders~2','Not a static file, continue.~p=Exception,HTTPS,*Static;r=GET /api/orders~3','The route is matched to OrdersController.Get.~p=Exception,HTTPS,Static,*Routing;r=GET /api/orders~4','The token is read: the user is Asha.~p=Exception,HTTPS,Static,Routing,*AuthN;r=GET /api/orders~5','The policy is allowed.~p=Exception,HTTPS,Static,Routing,AuthN,*AuthZ;r=GET /api/orders~6','The controller action runs.~p=Exception,HTTPS,Static,Routing,AuthN,AuthZ,*Controller;r=*200 OK~7']}],

'ASP.NET Core Dependency Injection':[
{n:'Singleton',t:'One coffee machine for the whole office, shared by everyone, all day.',b:['r1:Request 1:lane','r2:Request 2:lane','box:Instances created:set'],c:`
builder.Services.AddSingleton<ICache, MemoryCache>();
// Request 1 -> OrdersController(ICache)
// Request 2 -> ProductsController(ICache)`,s:['Registered once as Singleton.~r1=;r2=;box=~1','Request 1 needs ICache: created the first time.~r1=*Cache#1;r2=;box=*Cache#1~2','Request 2 gets the SAME instance.~r1=Cache#1;r2=*Cache#1;box=Cache#1~3','Lives until the app stops.~r1=;r2=;box=Cache#1~']},
{n:'Scoped',t:'One shopping trolley per customer visit: shared within the visit, new for the next customer.',b:['r1:Request 1:lane','r2:Request 2:lane','box:Instances created:set'],c:`
builder.Services.AddScoped<AppDb>();
// Request 1 -> OrderService(AppDb) + AuditService(AppDb)
// Request 2 -> OrderService(AppDb)`,s:['Registered as Scoped.~r1=;r2=;box=~1','Request 1: OrderService gets Db#1.~r1=*Db#1 OrderService;r2=;box=*Db#1~2','AuditService in the same request shares Db#1.~r1=Db#1 OrderService,*Db#1 AuditService;r2=;box=Db#1~2','Request 1 ends: Db#1 is disposed.~r1=;r2=;box=-Db#1~2','Request 2 gets a fresh Db#2.~r1=;r2=*Db#2;box=*Db#2~3']},
{n:'Transient',t:'Disposable cups: a new one every time anyone asks.',b:['r1:Request 1:lane','box:Instances created:set'],c:`
builder.Services.AddTransient<IPdfBuilder, PdfBuilder>();
// InvoiceService(IPdfBuilder) and ReportService(IPdfBuilder)`,s:['Registered as Transient.~r1=;box=~1','InvoiceService asks: new Pdf#1.~r1=*Pdf#1;box=*Pdf#1~2','ReportService asks: another new Pdf#2.~r1=Pdf#1,*Pdf#2;box=Pdf#1,*Pdf#2~2']}],

'Routing in ASP.NET Web API':[
{n:'Route matching',t:'A post office sorts letters to the right desk by reading the address.',b:['req:Incoming:queue','routes:Route table:row','hit:Handled by:lane'],c:`
[Route("api/orders")]
public class OrdersController : ControllerBase
{
    [HttpGet] public IActionResult All() => Ok();
    [HttpGet("{id:int}")] public IActionResult One(int id) => Ok(id);
}`,s:['Two requests arrive.~req=GET /api/orders/7,GET /api/orders/x;routes=GET api/orders,GET api/orders/{id:int};hit=~','/api/orders/7 is compared with the templates.~req=*GET /api/orders/7,GET /api/orders/x;routes=GET api/orders,*GET api/orders/{id:int};hit=~5','7 is an int: One(7) runs.~req=GET /api/orders/x;routes=GET api/orders,GET api/orders/{id:int};hit=*One(id 7)~5','"x" fails the :int constraint.~req=*GET /api/orders/x;routes=GET api/orders,-GET api/orders/{id:int};hit=One(id 7)~5','No match: 404.~req=;routes=GET api/orders,GET api/orders/{id:int};hit=*404 Not Found~']}],

'Create Web API for CRUD':[
{n:'POST create',t:'A new product is added to the catalogue.',b:['db:Products table:kv','res:Response:lane'],c:`
[HttpPost]
public IActionResult Create(Product p)
{
    p.Id = _db.Count + 1; _db.Add(p);
    return CreatedAtAction(nameof(Get), new { id = p.Id }, p);
}`,s:['The table holds 2 products.~db=1→Pen,2→Book;res=~','POST {name: Bag} arrives.~db=1→Pen,2→Book;res=*POST Bag~2','It gets id 3 and is saved.~db=1→Pen,2→Book,*3→Bag;res=POST Bag~4','201 Created with a Location header.~db=1→Pen,2→Book,3→Bag;res=*201 /api/products/3~5']},
{n:'GET read',t:'Look up a product by its id.',b:['db:Products table:kv','res:Response:lane'],c:`
[HttpGet("{id}")]
public IActionResult Get(int id)
{
    var p = _db.FirstOrDefault(x => x.Id == id);
    return p is null ? NotFound() : Ok(p);
}`,s:['GET /api/products/2.~db=1→Pen,2→Book,3→Bag;res=*GET 2~2','Search the table.~db=1→Pen,*2→Book,3→Bag;res=GET 2~4','Found: 200 with JSON.~db=1→Pen,2→Book,3→Bag;res=*200 Book~5','GET /api/products/9: no such id.~db=1→Pen,2→Book,3→Bag;res=*404~5']},
{n:'PUT update',t:'Rename a product.',b:['db:Products table:kv','res:Response:lane'],c:`
[HttpPut("{id}")]
public IActionResult Update(int id, Product p)
{
    var i = _db.FindIndex(x => x.Id == id); if (i < 0) return NotFound();
    _db[i] = p with { Id = id }; return NoContent();
}`,s:['PUT /api/products/2 {name: Notebook}.~db=1→Pen,2→Book,3→Bag;res=*PUT 2~2','Find row 2.~db=1→Pen,*2→Book,3→Bag;res=PUT 2~4','Replace it.~db=1→Pen,*2→Notebook,3→Bag;res=PUT 2~5','204 No Content.~db=1→Pen,2→Notebook,3→Bag;res=*204~5']},
{n:'DELETE remove',t:'Take a product off the catalogue.',b:['db:Products table:kv','res:Response:lane'],c:`
[HttpDelete("{id}")]
public IActionResult Delete(int id)
{
    var p = _db.FirstOrDefault(x => x.Id == id); if (p is null) return NotFound();
    _db.Remove(p); return NoContent();
}`,s:['DELETE /api/products/3.~db=1→Pen,2→Notebook,3→Bag;res=*DELETE 3~2','Find it.~db=1→Pen,2→Notebook,*3→Bag;res=DELETE 3~4','Remove it.~db=1→Pen,2→Notebook;res=DELETE 3~5','204 No Content.~db=1→Pen,2→Notebook;res=*204~5']}],

'Parameter Binding in ASP.NET Web API':[
{n:'Where values come from',t:'A courier label: address from the route, delivery options from the query string, the parcel in the body.',b:['req:HTTP request parts:row','args:Action parameters:kv'],c:`
// PUT /api/items/5?notify=true   X-Tenant: acme   body {"name":"Pen"}
[HttpPut("{id}")]
public IActionResult Update([FromRoute] int id, [FromQuery] bool notify,
    [FromHeader(Name = "X-Tenant")] string tenant, [FromBody] ItemDto dto) => NoContent();`,s:['The request has a route, query, header and body.~req=route /5,query notify=true,header acme,body Pen;args=~1','The route value goes to id.~req=query notify=true,header acme,body Pen;args=*id→5~3','The query string goes to notify.~req=header acme,body Pen;args=id→5,*notify→true~3','The header goes to tenant.~req=body Pen;args=id→5,notify→true,*tenant→acme~4','The JSON body is deserialized into dto.~req=;args=id→5,notify→true,tenant→acme,*dto→Pen~4']}],

'Consume Web API using HttpClient':[
{n:'Round trip',t:'Your app phones another service and gets an answer back.',b:['app:Your app:lane','net:Network:lane','api:Remote API:lane'],c:`
var http = factory.CreateClient("shop");
var res = await http.GetAsync("api/products/2");
res.EnsureSuccessStatusCode();
var p = await res.Content.ReadFromJsonAsync<Product>();
Console.WriteLine(p.Name);`,s:['The factory gives you a pooled client.~app=*HttpClient;net=;api=~1','The GET request goes out.~app=;net=*GET /products/2;api=~2','The API handles it.~app=;net=;api=*Find 2~2','200 + JSON comes back.~app=;net=*200 JSON;api=~2','The status is checked.~app=*200 OK;net=;api=~3','JSON is turned into a Product object.~app=*Product Pen;net=;api=~4~Pen']}],

'Hangfire':[
{n:'Fire-and-forget',t:'Drop a letter in the post box and walk away; the postman delivers it later.',b:['app:Web request:lane','db:Job storage:queue','w:Worker:lane','ok:Succeeded:row'],c:`
BackgroundJob.Enqueue(() => mailer.SendWelcome("asha@corp.com"));
return Ok("Registered");
// Hangfire server
// worker polls storage -> runs SendWelcome`,s:['A user registers.~app=*Register;db=;w=;ok=~1','The job is saved to storage, not run now.~app=Register;db=*SendWelcome;w=;ok=~1','The request returns immediately.~app=*200 Registered;db=SendWelcome;w=;ok=~2','A worker picks up the job.~app=;db=;w=*SendWelcome;ok=~4','Done.~app=;db=;w=;ok=*SendWelcome~4']},
{n:'Automatic retry',t:'If delivery fails, the postman tries again later.',b:['db:Job storage:queue','w:Worker:lane','st:State:lane'],c:`
[AutomaticRetry(Attempts = 3)]
public void SyncToErp(int orderId) => erp.Push(orderId);
BackgroundJob.Enqueue(() => SyncToErp(42));`,s:['Enqueued.~db=*SyncToErp 42;w=;st=Enqueued~3','The worker runs it.~db=;w=*SyncToErp 42;st=Processing~2','The ERP is down: exception.~db=;w=-SyncToErp 42;st=*Failed~2','Rescheduled with a delay.~db=*SyncToErp 42 retry 1;w=;st=Scheduled~1','It runs again and the ERP is back.~db=;w=*SyncToErp 42;st=Processing~2','Success.~db=;w=;st=*Succeeded~']},
{n:'Recurring',t:'A monthly bill run, like a calendar reminder that fires on its own.',b:['cron:Schedule:lane','runs:Runs:row'],c:`
RecurringJob.AddOrUpdate("monthly-invoices",
    () => invoices.Generate(), "0 2 1 * *");`,s:['Registered with a CRON: 2am on the 1st.~cron=*0 2 1 * *;runs=~1-2','1 Nov 2am: runs.~cron=0 2 1 * *;runs=*Nov~2','1 Dec 2am: runs again.~cron=0 2 1 * *;runs=Nov,*Dec~2','Survives restarts: the schedule is stored in the DB.~cron=0 2 1 * *;runs=Nov,Dec~']}],

'Basic Concepts of Authentication, Authorization':[
{n:'Badge and doors',t:'Your ID badge proves who you are; the access list decides which doors open.',b:['u:User:lane','gate:Checks:row','res:Result:lane'],c:`
app.UseAuthentication();
app.UseAuthorization();
[Authorize(Roles = "Admin")]
[HttpDelete("{id}")] public IActionResult Delete(int id) => NoContent();`,s:['Asha logs in and receives a JWT.~u=*Asha + token;gate=;res=~','The request carries the token.~u=Asha + token;gate=;res=~','Authentication: is the token valid? Yes, she is Asha, role User.~u=Asha;gate=*AuthN ✓;res=~1','Authorization: the endpoint needs Admin.~u=Asha;gate=AuthN ✓,*AuthZ needs Admin;res=~2-3','She is not an Admin: 403 Forbidden.~u=Asha;gate=AuthN ✓,-AuthZ;res=*403~3','No token at all would give 401 instead.~u=;gate=;res=401 if no token~']}],

'Oauth 2.0, Keycloak':[
{n:'Authorization code flow',t:'A hotel key card: reception (Keycloak) checks your ID and gives a card; doors (APIs) only check the card.',b:['br:Browser:lane','app:Your app:lane','kc:Keycloak:lane','api:API:lane'],c:`
// 1. /login -> redirect to Keycloak
// 2. user logs in on Keycloak
// 3. redirect back with ?code=abc
// 4. app exchanges code for tokens
// 5. API call with Bearer token
o.Authority = "https://keycloak/realms/shop";`,s:['The user clicks Login.~br=*Login;app=;kc=;api=~1','Redirected to Keycloak\'s page.~br=;app=;kc=*Login page;api=~1-2','The password goes only to Keycloak.~br=;app=;kc=*Verify user;api=~2','Back to the app with a one-time code.~br=;app=*code abc;kc=;api=~3','The app swaps the code for tokens.~br=;app=;kc=*Exchange code;api=~4','Tokens issued.~br=;app=*access token;kc=;api=~4','The API validates the token signature.~br=;app=;kc=;api=*Bearer ✓~5-6','Data returned.~br=*200 OK;app=;kc=;api=~5']}],

'Layered architecture overview':[
{n:'Through the layers',t:'A restaurant: waiter, head chef, recipe book, supplier.',b:['api:API:lane','app:Application:lane','dom:Domain:lane','inf:Infrastructure:lane'],c:`
// API:            OrdersController.Place(dto)
// Application:    OrderService.PlaceAsync(dto)
// Domain:         Order.Create(customer, items)  -> rules
// Infrastructure: OrderRepository.AddAsync(order) -> SQL`,s:['The waiter (API) takes the order.~api=*POST /orders;app=;dom=;inf=~1','The head chef (Application) coordinates.~api=;app=*PlaceAsync;dom=;inf=~2','The recipe (Domain) enforces the rules: at least 1 item.~api=;app=PlaceAsync;dom=*Order.Create ✓;inf=~3','The supplier (Infrastructure) stores it.~api=;app=PlaceAsync;dom=;inf=*INSERT Orders~4','Back up the chain: 201 Created.~api=*201 Created;app=;dom=;inf=~1']}]
};
