window.M=[
{id:'csharp',name:'C# basics',groups:[{g:'C#.NET basics',items:[
{t:'Setup Console Application',d:'Create, build and run your first .NET console app with the dotnet CLI.',f:'dotnet new~Scaffolds a project: HelloApp.csproj and Program.cs~1|Restore~NuGet downloads the packages the project needs~2|Build~Roslyn compiles C# into IL inside a .dll~3|Run~The CLR loads the IL, JIT-compiles it to machine code and runs it~4|Output~Console.WriteLine prints to the terminal~6',c:`
dotnet new console -n HelloApp
cd HelloApp && dotnet restore
dotnet build
dotnet run
// Program.cs (top-level statements)
Console.WriteLine("Hello, .NET!");`},
{t:'Basic Structure of C# Program',d:'Namespaces, classes and the Main method: where execution begins.',f:'using~Imports namespaces so you can write Console instead of System.Console~1|namespace~Groups related types and avoids name clashes~2|class~A container for data and behaviour~4|Main~The entry point the runtime calls first~6|Statements~Run top to bottom inside Main~8',c:`
using System;
namespace HelloApp
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.WriteLine("Hello World");
        }
    }
}`},
{t:'Data Types',d:'Value types hold data directly; reference types hold a pointer to data on the heap.',f:'Value types~int, double, bool, char, struct: stored inline~1-4|Reference types~string, arrays, classes: variable stores a reference~5-6|Nullable~int? lets a value type also be null~7|var~Compiler infers the type, still strongly typed~8',s:'0~int age = 30 takes 4 bytes~1~age=30|0~double holds 64-bit floating point~2~price=9.99|0~bool is true or false~3~ok=true|0~char is one UTF-16 character~4~grade=A|1~string points to text on the heap~5~name=-> "Asha"|1~array is a reference to a heap block~6~nums=-> [1,2,3]|2~Nullable starts as null~7~score=null|3~var infers int~8~count=10 (int)',c:`
int age = 30;
double price = 9.99;
bool ok = true;
char grade = 'A';
string name = "Asha";
int[] nums = { 1, 2, 3 };
int? score = null;
var count = 10;`},
{t:'Literals',d:'Fixed values written in code: numeric, string, char, boolean and null.',f:'Integer~Decimal, hex 0x, binary 0b, with _ separators~1-3|Real~Suffix f for float, m for decimal~4-5|Char & string~Single quotes for char, double for string, @ for verbatim~6-8|Bool & null~true, false and null~9',c:`
int dec = 1_000_000;
int hex = 0xFF;
int bin = 0b1010;
float f = 3.14f;
decimal money = 19.99m;
char c = 'Z';
string s = "Hello";
string path = @"C:temp";
bool yes = true; string none = null;`},
{t:'Type Casting',d:'Convert between types: implicit when safe, explicit when data might be lost.',f:'Implicit~Small to big type, no data loss~2|Explicit~Big to small, you cast and may lose data~4|Convert~Convert class handles different families~6|Parse~Turn text into a number~7|TryParse~Safe parse without exceptions~8',s:'0~int fits in long, so it converts automatically~2~i=42,l=42|1~(int) drops the decimal part~4~d=9.78,x=9|2~Convert.ToString turns the number into text~6~str="42"|3~int.Parse reads "123"~7~n=123|4~TryParse returns false instead of throwing~8~okParse=false,v=0',c:`
int i = 42;
long l = i;           // implicit
double d = 9.78;
int x = (int)d;       // explicit -> 9
// helpers
string str = Convert.ToString(i);
int n = int.Parse("123");
bool okParse = int.TryParse("abc", out int v);`},
{t:'Variables',d:'Named storage locations with a type, a scope and a lifetime.',f:'Declare~Give a type and a name~1|Assign~Store a value~2|Use~Read the value in expressions~3|Scope~A variable exists only inside its { } block~5-8',s:'0~Declare counter, unassigned~1~counter=?|1~Assign 5~2~counter=5|2~Read and add 1~3~counter=6|3~Enter a block, inner is created~6~inner=10|3~Leave block, inner is gone~8~inner=(out of scope)',c:`
int counter;
counter = 5;
counter = counter + 1;
if (counter > 0)
{
    int inner = 10;
    Console.WriteLine(inner);
}
// inner not accessible here`},
{t:'Operators',d:'Symbols that act on values: arithmetic, comparison, logical, assignment and null operators.',f:'Arithmetic~+ - * / %~2-3|Comparison~== != > <~4|Logical~AND, OR, NOT combine bools~5|Assignment~+= and friends~6|Null ops~?? fallback and ?. safe access~8-9',s:'0~10 / 3 with ints is 3~2~a=10,b=3,div=3|0~10 % 3 is the remainder 1~3~mod=1|1~a > b is true~4~gt=true|2~true AND false is false~5~both=false|3~a += 5~6~a=15|4~name is null, so ?? uses "guest"~9~user="guest"',c:`
int a = 10, b = 3;
int div = a / b;
int mod = a % b;
bool gt = a > b;
bool both = gt && false;
a += 5;
string name = null;
int? len = name?.Length;
string user = name ?? "guest";`},
{t:'Control Flow Statements (If-Else, Switch)',d:'Choose which code runs based on conditions.',f:'Evaluate~Check the condition~2|if branch~Runs when true~3|else if~Next check when previous failed~4|else~Fallback~6|switch~Jump straight to a matching case~8-13',s:'0~marks = 72. Is 72 >= 90?~2~marks=72|2~No, try 72 >= 60: yes~4|2~Grade B chosen~5~grade=B~Grade B|4~switch on day = 3~8~day=3|4~case 3 matches~11~~Wednesday',c:`
int marks = 72; string grade;
if (marks >= 90)
    grade = "A";
else if (marks >= 60)
    grade = "B";
else grade = "C";
int day = 3;
switch (day)
{
    case 1: Console.WriteLine("Monday"); break;
    case 3: Console.WriteLine("Wednesday"); break;
    default: Console.WriteLine("Other"); break;
}`},
{t:'Loops (While, Do While, For)',d:'Repeat code. Watch the for loop check, run, update and check again until the condition fails.',o:'ring',f:'Init~~2|Check~~2|Body~~4|Update~~2|Exit~~7',s:'0~int i = 0 runs only once~2~i=0,sum=0|1~Is 0 < 3? true, enter body~2|2~sum += 0~4-5~sum=0~i=0 sum=0|3~i++ makes i = 1~2~i=1|1~Is 1 < 3? true~2|2~sum += 1~4-5~sum=1~i=1 sum=1|3~i++ makes i = 2~2~i=2|1~Is 2 < 3? true~2|2~sum += 2~4-5~sum=3~i=2 sum=3|3~i++ makes i = 3~2~i=3|1~Is 3 < 3? false, leave loop~2|4~Code after the loop runs~7~~Done: 3',c:`
int sum = 0;
for (int i = 0; i < 3; i++)
{
    sum += i;
    Console.WriteLine($"i={i} sum={sum}");
}
Console.WriteLine($"Done: {sum}");
// while: checks first
while (sum > 0) sum--;
// do-while: body runs at least once
do { sum++; } while (sum < 1);`},
{t:'Statement (Break, Continue, Goto)',d:'Jump statements change normal loop flow: skip one turn, stop the loop, or jump to a label.',o:'ring',f:'Check~~1|continue?~~3|break?~~4|Print~~5|Exit~~7',s:'0~i = 1, enter loop~1~i=1|1~1 is odd, continue skips the rest~3|0~i = 2~1~i=2|1~2 is even, no skip~3|2~2 == 4? no~4|3~Print 2~5~~2|0~i = 3~1~i=3|1~odd, continue~3|0~i = 4~1~i=4|1~even~3|2~4 == 4, break leaves the loop~4|4~After loop~7~~Stopped at 4',c:`
for (int i = 1; i <= 10; i++)
{
    if (i % 2 != 0) continue;
    if (i == 4) break;
    Console.WriteLine(i);
}
Console.WriteLine("Stopped at 4");
// goto jumps to a label (rarely needed)
goto end;
end: Console.WriteLine("End");`},
{t:'Functions',d:'Reusable named blocks of code that take parameters and return a value.',f:'Call~Caller passes arguments~6|Stack frame~New frame created with parameters~1|Execute~Body runs~3|Return~Value goes back, frame removed~3|Continue~Caller uses result~7',s:'0~Main calls Add(2, 3)~6|1~Frame for Add: a=2, b=3~1~a=2,b=3|2~Compute a + b~3~result=5|3~return 5, frame popped~3~a=(gone),b=(gone)|4~total receives 5~7~total=5~5',c:`
static int Add(int a, int b)
{
    return a + b;
}
// caller
static void Main() {
    int total = Add(2, 3);
    Console.WriteLine(total);
}`},
{t:'User Defined Functions',d:'Methods you write yourself, with optional, named and params parameters.',f:'Define~Return type, name, parameters~1|Optional~Default value if not passed~1|Named~Pass by name in any order~5|params~Any number of arguments~3|Call~Runs your logic~6-7',c:`
static string Greet(string name, string prefix = "Hi")
    => $"{prefix}, {name}";
static int Sum(params int[] n) => n.Sum();

Console.WriteLine(Greet(prefix: "Hello", name: "Ravi"));
Console.WriteLine(Greet("Asha"));
Console.WriteLine(Sum(1, 2, 3, 4));`},
{t:'Call by Value and Call by Reference',d:'By value copies the data; ref and out pass the variable itself so changes are visible to the caller.',f:'Caller~Owns x~7|By value~Copy goes in~1|By ref~Alias to x goes in~2|out~Method must assign~3|Result~See what changed~9-10',s:'0~x = 10~7~x=10|1~ByValue gets a copy n=10, sets it to 99~1~n(copy)=99|0~x is still 10~8~x=10|2~ByRef gets an alias to x, sets 99~2~x=99|4~Caller sees 99~9~~x=99|3~out must assign before return~3~y=7~y=7',c:`
static void ByValue(int n) { n = 99; }
static void ByRef(ref int n) { n = 99; }
static void Make(out int n) { n = 7; }


// caller
int x = 10;
ByValue(x);
ByRef(ref x); Console.WriteLine($"x={x}");
Make(out int y); Console.WriteLine($"y={y}");`},
{t:'User Input and Output',d:'Read text from the keyboard and write formatted text to the console.',f:'Prompt~Write asks the user~1|ReadLine~Waits for Enter, returns a string~2|Parse~Convert text to a number~3|Output~Interpolated string prints result~4',s:'0~Write prints without a newline~1~~Enter age:|1~User types 25 and presses Enter~2~input="25"|2~TryParse converts to int~3~age=25|3~Print result~4~~Next year you will be 26',c:`
Console.Write("Enter age: ");
string input = Console.ReadLine();
int.TryParse(input, out int age);
Console.WriteLine($"Next year you will be {age + 1}");`},
{t:'Command Line Arguments',d:'Values passed after the program name arrive in Main as string[] args.',f:'Terminal~dotnet run -- Asha 3~1|args[]~Runtime fills the array~3|Read~Index into args~5-6|Use~Program logic~7',s:'0~User runs the app with two arguments~1|1~args = ["Asha","3"]~3~args.Length=2|2~name = args[0]~5~name=Asha|2~times = 3~6~times=3|3~Loop prints greeting~7~~Hi Asha (x3)',c:`
// dotnet run -- Asha 3
static void Main(string[] args)
{
    if (args.Length < 2) return;
    string name = args[0];
    int times = int.Parse(args[1]);
    for (int i = 0; i < times; i++) Console.WriteLine($"Hi {name}");
}`},
{t:'String',d:'Strings are immutable: every change creates a new string. Use StringBuilder for many edits.',f:'Create~"Hi" lives on the heap~1|Modify~Concatenation makes a new object~2|Methods~ToUpper, Substring, Contains~3-4|StringBuilder~Edits one buffer in place~6-8',s:'0~s points to "Hi"~1~s=-> "Hi"|1~s += " there" creates a NEW string~2~s=-> "Hi there" (new)|2~ToUpper returns another new string~3~up="HI THERE"|2~Contains checks text~4~has=true|3~StringBuilder appends to one buffer~6-7~sb="ab"|3~ToString builds the final string once~8~~ab',c:`
string s = "Hi";
s += " there";
string up = s.ToUpper();
bool has = s.Contains("there");
// many edits: StringBuilder
var sb = new StringBuilder();
sb.Append("a"); sb.Append("b");
Console.WriteLine(sb.ToString());`},
{t:'Static Keyword',d:'Static members belong to the type itself, shared by all instances, not to any one object.',f:'Type loaded~Static field created once~3|Object 1~new Counter() increments shared Count~4|Object 2~Same Count again~8|Access~Use ClassName.Member~9',s:'0~Count starts at 0, one copy for the class~3~Counter.Count=0|1~First object made~7~Counter.Count=1|2~Second object made~8~Counter.Count=2|3~Read through the type name~9~~2',c:`
class Counter
{
    public static int Count = 0;
    public Counter() { Count++; }
}

var a = new Counter();
var b = new Counter();
Console.WriteLine(Counter.Count);`},
{t:'Static vs Non-Static Members',d:'Instance members need an object and have per-object data; static members are shared.',f:'Class~Defines both kinds~1|Instance~Each object has its own Name~3|Static~One School for all~4|Calls~obj.Method() vs Class.Method()~8-10',s:'1~s1.Name = "Asha"~8~s1.Name=Asha|1~s2.Name = "Ravi", separate copy~9~s2.Name=Ravi|2~Student.School shared by both~10~Student.School=DPS|3~Static method cannot use Name~5~~Instance data not available',c:`
class Student
{
    public string Name;
    public static string School = "DPS";
    public static void Info() => Console.WriteLine(School);
}

var s1 = new Student { Name = "Asha" };
var s2 = new Student { Name = "Ravi" };
Student.Info();`},
{t:'Const and Read-Only',d:'const is fixed at compile time; readonly is set once at runtime, in the declaration or constructor.',f:'const~Baked into IL at compile time~3|readonly~Assigned at runtime~4|Constructor~Last chance to set readonly~6|After~Both locked~9',s:'0~Pi is replaced by 3.14 wherever used~3~Pi=3.14 (compile time)|1~CreatedAt declared~4|2~Constructor sets CreatedAt~6~CreatedAt=now|3~Assigning later is a compile error~9~~error CS0191',c:`
class Config
{
    public const double Pi = 3.14;
    public readonly DateTime CreatedAt;
    public Config()
    { CreatedAt = DateTime.Now; }
}
var c = new Config();
// c.CreatedAt = DateTime.Now;  // error`},
{t:'Properties',d:'Getters and setters that look like fields but run code: validation, computed values, access control.',f:'Set~Assignment calls set accessor~9|Validate~Reject bad values~6|Store~Backing field updated~6|Get~Reading calls get~10',s:'0~p.Age = -5 calls set~9~value=-5|1~Validation fails, throws~6~~ArgumentException|0~p.Age = 30~9~value=30|2~_age stored~6~_age=30|3~Get returns _age~10~~30',c:`
class Person
{
    private int _age;
    public int Age
    {
        get => _age; set => _age = value >= 0 ? value : throw new ArgumentException();
    }
    public string Name { get; set; } = "";  // auto-property
}
var p = new Person(); p.Age = 30;
Console.WriteLine(p.Age);`},
{t:'Checked and Unchecked Keywords',d:'Control what happens on integer overflow: throw an exception or silently wrap around.',f:'Max value~int.MaxValue~1|unchecked~Wraps to negative~2|checked~Throws OverflowException~4|Catch~Handle it~5',s:'0~max = 2147483647~1~max=2147483647|1~unchecked max + 1 wraps~2~wrap=-2147483648|2~checked max + 1 detects overflow~4|3~Exception caught~5~~Overflow!',c:`
int max = int.MaxValue;
int wrap = unchecked(max + 1);
try {
    int boom = checked(max + 1);
} catch (OverflowException) { Console.WriteLine("Overflow!"); }`},
{t:'Stack and Heap Memory',d:'Value types and method frames live on the fast stack; objects live on the heap, managed by the GC.',f:'Stack~Frames, locals, references~|Heap~Objects, arrays, strings~|GC~Frees unreachable objects~',s:'0~int a = 10 sits on the stack~1~stack: a=10|0~int b = a copies the value~2~stack: b=10|1~new Point() allocates on the heap~3~heap: Point{X=0}|0~p1 on the stack holds the address~3~stack: p1=-> Point|0~p2 = p1 copies only the reference~4~stack: p2=-> same Point|1~p2.X = 5 changes the shared object~5~heap: Point{X=5}~p1.X=5|2~When the method ends, frames pop; Point becomes unreachable and the GC collects it~6~heap: (collected)',c:`
int a = 10;
int b = a;
Point p1 = new Point();
Point p2 = p1;
p2.X = 5; Console.WriteLine($"p1.X={p1.X}");
// method returns -> stack cleared
class Point { public int X; }`},
{t:'Boxing and Unboxing',d:'Boxing wraps a value type in a heap object; unboxing copies it back. Both cost performance.',f:'Stack value~int on the stack~1|Box~Copy into a new heap object~2|Heap object~object o points here~2|Unbox~Cast copies the value back~3',s:'0~i = 123 on the stack~1~i=123|1~Assigning to object triggers boxing~2|2~Heap now holds a boxed 123~2~o=-> [box 123]|3~(int)o unboxes a copy~3~j=123|0~Changing i does not affect the box~4~i=999,o=-> [box 123]',c:`
int i = 123;
object o = i;      // boxing
int j = (int)o;    // unboxing
i = 999;
// avoid: ArrayList boxes; prefer List<int>`}
]}]},
{id:'advanced',name:'Advanced C#',groups:[
{g:'Exception handling',items:[
{t:'Exception Handling',d:'try runs risky code, catch handles errors, finally always cleans up.',f:'try~Run risky code~1|Throw~Error raised~3|catch~Matching handler runs~5|finally~Always runs~9|Continue~Program carries on~11',s:'0~Enter try~1|0~Read element 5 of a 3-item array~3|1~IndexOutOfRangeException thrown~3~ex=IndexOutOfRange|2~Matching catch runs~5-7~~Bad index|3~finally always runs~9~~Cleanup|4~Program continues~11~~Next line',c:`
try
{
    int[] a = new int[3]; int x = a[5];
}
catch (IndexOutOfRangeException ex)
{
    Console.WriteLine("Bad index");
}
finally { Console.WriteLine("Cleanup"); }

Console.WriteLine("Next line");`},
{t:'Multiple Catch Blocks',d:'Catch blocks are checked top to bottom; the first matching type wins, so put specific ones first.',f:'Throw~Exception raised~2|Catch 1~FormatException?~4|Catch 2~DivideByZero?~5|Catch 3~Exception (fallback)~6',s:'0~10 / 0 throws DivideByZeroException~2~ex=DivideByZero|1~Is it FormatException? no~4|2~DivideByZeroException: match~5~~Cannot divide by zero|3~General catch is skipped~6',c:`
try {
    int z = 0; int r = 10 / z;
}
catch (FormatException) { Console.WriteLine("Bad format"); }
catch (DivideByZeroException) { Console.WriteLine("Cannot divide by zero"); }
catch (Exception ex) { Console.WriteLine(ex.Message); }`},
{t:'Finally Block',d:'finally runs whether the try succeeds, throws, or returns. Use it to release resources.',f:'Open~Acquire resource~1|try~Use it~3|Error~May throw~4|finally~Dispose always~6|using~Shortcut that compiles to try/finally~8',s:'0~Open file stream~1~fs=open|1~Read data~3|2~Exception thrown mid-read~4~ex=IOException|3~finally still disposes the stream~6~fs=closed~Stream closed|4~using does the same automatically~8',c:`
var fs = File.OpenRead("data.txt");
try {
    fs.ReadByte();
    throw new IOException();
} finally {
    fs.Dispose(); Console.WriteLine("Stream closed");
}
using var fs2 = File.OpenRead("data.txt"); // auto-dispose`},
{t:'Inner Exception',d:'Wrap a low-level exception in a meaningful one while keeping the original as InnerException.',f:'Low level~SqlException or IO error~3|Catch~Lower layer catches it~5|Wrap~throw new with inner~6|Top~Caller sees both~10-11',s:'0~Database layer fails~3~ex=TimeoutException|1~Repository catches~5|2~Wrap in DataAccessException~6~outer=DataAccessException,inner=Timeout|3~UI logs both messages~11~~Could not load orders <- Timeout',c:`
void LoadOrders() {
    try {
        throw new TimeoutException("Timeout");
    }
    catch (Exception ex) {
        throw new Exception("Could not load orders", ex);
    }
}
try { LoadOrders(); }
catch (Exception e) {
    Console.WriteLine($"{e.Message} <- {e.InnerException?.Message}");
}`},
{t:'Exception Handling Abuse',d:'Exceptions are for the unexpected. Using them for normal flow is slow and hides bugs.',f:'Bad~try/catch as an if statement~1-2|Cost~Stack trace capture is expensive~1|Better~Validate with TryParse~4|Rule~Catch only what you can handle~6',s:'0~Using exceptions to test input~1-2~~slow path|1~Each throw collects a stack trace~1|2~TryParse returns bool, no exception~4~ok=false|3~Never swallow with empty catch~6',c:`
try { int n = int.Parse(text); }
catch { n = 0; }          // abuse
// better
int.TryParse(text, out int m);
// never do this
try { Save(); } catch { }  // hides bugs`}]},
{g:'Events, delegates and lambda expressions',items:[
{t:'Course Structure of Events, Delegates and Lambda Expression',d:'How the three fit: a delegate is a method pointer, an event is a safe delegate, a lambda is a short way to write the method.',f:'Delegate~Type-safe pointer to a method~1|Anonymous method~Inline method body~3|Lambda~Shortest syntax~4|Event~Publisher notifies subscribers via delegate~6',c:`
delegate void Notify(string msg);
Notify n1 = Show;
Notify n2 = delegate (string m) { Console.WriteLine(m); };
Notify n3 = m => Console.WriteLine(m);
// event built on delegate
public event Notify OnDone;
static void Show(string m) => Console.WriteLine(m);`},
{t:'Roles of Events, Delegates and Event Handler',d:'Publisher raises the event, the delegate carries the call, the handler in the subscriber reacts.',f:'Publisher~Declares the event~3|Subscriber~Attaches a handler with +=~9|Raise~Invoke when something happens~5|Handler~Subscriber method runs~10',s:'1~Subscriber attaches Handler~9|0~Order placed: publisher raises Placed~5|2~Delegate calls each handler~5|3~Handler runs in subscriber~10~~Email sent for order 42',c:`
class Order
{
    public event EventHandler<int> Placed;
    public void Place(int id)
    { Placed?.Invoke(this, id); }
}
var order = new Order();
// subscriber
order.Placed += (s, id) =>
    Console.WriteLine($"Email sent for order {id}");
order.Place(42);`},
{t:'Delegates in C#',d:'A delegate is a type that holds a reference to a method with a matching signature.',f:'Declare~Define the signature~1|Instantiate~Point to a method~3|Invoke~Call through the delegate~4|Method~Target runs~6',s:'0~MathOp takes two ints, returns int~1|1~op points to Multiply~3~op=-> Multiply|2~op(3, 4) is invoked~4|3~Multiply runs and returns 12~6~result=12~12',c:`
delegate int MathOp(int a, int b);

MathOp op = Multiply;
int result = op(3, 4);
Console.WriteLine(result);
static int Multiply(int a, int b) => a * b;`},
{t:'Multicast Delegates',d:'One delegate can hold a list of methods; invoking it calls them all, in order.',f:'Delegate~Invocation list~1|Method A~First subscriber~6|Method B~Second subscriber~7|Method C~Third~8',s:'0~log = Console logger~2~list=[ToConsole]|0~+= ToFile~3~list=[ToConsole, ToFile]|0~+= ToDb~4~list=[ToConsole, ToFile, ToDb]|1~Invoke: ToConsole runs~5~~console: Saved|2~then ToFile~5~~file: Saved|3~then ToDb~5~~db: Saved|0~-= removes one~9~list=[ToConsole, ToDb]',c:`
Action<string> log = null;
log += ToConsole;
log += ToFile;
log += ToDb;
log("Saved");
static void ToConsole(string m) => Console.WriteLine($"console: {m}");
static void ToFile(string m) => Console.WriteLine($"file: {m}");
static void ToDb(string m) => Console.WriteLine($"db: {m}");
// log -= ToFile;`},
{t:'Delegates Real-Time Example',d:'Pass a rule as a delegate so one method works for many conditions, like promoting employees by any criteria.',f:'List~Employees~1|Rule~Delegate passed in~6|Loop~Check each employee~8|Match~Rule returns true~9|Output~Promoted~9',s:'0~Two employees loaded~1-2|1~Rule: experience >= 5~5|2~Check Asha (6 yrs)~8|3~Rule true~9~~Promoted: Asha|2~Check Ravi (2 yrs)~8|3~Rule false, skip~9',c:`
var staff = new List<Emp> { new("Asha", 6), new("Ravi", 2) };

delegate bool IsPromotable(Emp e);
Promote(staff, e => e.Years >= 5);
static void Promote(List<Emp> list, IsPromotable rule) {
    foreach (var e in list)
        if (rule(e)) Console.WriteLine($"Promoted: {e.Name}");
}
record Emp(string Name, int Years);`},
{t:'Generic Delegates',d:'Built-in Func, Action and Predicate mean you rarely declare your own delegate type.',f:'Func~Returns a value~1|Action~Returns void~2|Predicate~Returns bool~3|Invoke~Use them~4-6',s:'0~Func<int,int,int> add~1|1~Action<string> print~2|2~Predicate<int> isEven~3|0~add(2,3)~4~sum=5|2~isEven(4)~5~even=true|1~print~6~~5 true',c:`
Func<int, int, int> add = (a, b) => a + b;
Action<string> print = s => Console.WriteLine(s);
Predicate<int> isEven = n => n % 2 == 0;
int sum = add(2, 3);
bool even = isEven(4);
print($"{sum} {even}");`},
{t:'Anonymous Method',d:'An unnamed method written inline with the delegate keyword; it can capture outer variables.',f:'Outer var~bonus = 100~1|Define~delegate { } inline~2|Capture~Uses bonus from outside~2|Invoke~Runs body~3',s:'0~bonus = 100~1~bonus=100|1~Anonymous method created~2|2~It captures bonus by reference~2|3~calc(500)~3~total=600~600',c:`
int bonus = 100;
Func<int, int> calc = delegate (int salary) { return salary + bonus; };
Console.WriteLine(calc(500));`},
{t:'Lambda Expressions',d:'Compact => syntax for anonymous functions, heavily used with LINQ.',f:'Source~List of numbers~1|Where~Lambda filters~2|Select~Lambda transforms~3|Result~New sequence~4',s:'0~nums = [1..6]~1~nums=[1,2,3,4,5,6]|1~n => n % 2 == 0 keeps evens~2~evens=[2,4,6]|2~n => n * n squares~3~squares=[4,16,36]|3~Print~4~~4, 16, 36',c:`
var nums = new List<int> { 1, 2, 3, 4, 5, 6 };
var evens = nums.Where(n => n % 2 == 0);
var squares = evens.Select(n => n * n);
Console.WriteLine(string.Join(", ", squares));`},
{t:'Events in C# with Examples',d:'An event exposes a delegate safely: outsiders can only subscribe or unsubscribe, not invoke it.',f:'Publisher~Thermostat~1|Subscribe~+= handlers~9-10|Change~Temperature set~6|Raise~Event fires~6|Handlers~Fan and alarm react~9-10',s:'1~Fan subscribes~9|1~Alarm subscribes~10|2~Temp set to 45~11~temp=45|3~Over 40, raise TooHot~6|4~Fan reacts~9~~Fan ON|4~Alarm reacts~10~~ALARM 45',c:`
class Thermostat {
    public event Action<int> TooHot;
    private int _t;
    public int Temp {
        set { _t = value;
              if (_t > 40) TooHot?.Invoke(_t); }
    }
}
var th = new Thermostat();
th.TooHot += t => Console.WriteLine("Fan ON");
th.TooHot += t => Console.WriteLine($"ALARM {t}");
th.Temp = 45;`}]},
{g:'Collections',items:[
{t:'Collections in C#',d:'Generic containers for groups of objects: List, Dictionary, HashSet, Queue and Stack.',f:'List~Ordered, indexed~1|Dictionary~Key to value lookup~2|HashSet~Unique items~3|Queue~First in, first out~4|Stack~Last in, first out~5',s:'0~List keeps order~1~list=[a,b]|1~Dictionary maps ids~2~dict={1:Asha}|2~HashSet drops duplicate 1~3~set={1,2}|3~Queue: Enqueue then Dequeue gets first~4~queue=[job2]|4~Stack: Pop gets last~5~stack=[x]',c:`
var list = new List<string> { "a", "b" };
var dict = new Dictionary<int, string> { [1] = "Asha" };
var set = new HashSet<int> { 1, 2, 1 };
var queue = new Queue<string>(); queue.Enqueue("job1"); queue.Enqueue("job2"); queue.Dequeue();
var stack = new Stack<string>(); stack.Push("x"); stack.Push("y"); stack.Pop();`}]},
{g:'File handling',items:[
{t:'File Handling Introduction',d:'System.IO classes read and write files and folders as streams of bytes or text.',f:'Path~Locate the file~1|Open~Get a stream~2|Read/Write~Bytes or text~3|Close~Release the handle~4',c:`
string path = Path.Combine("data", "notes.txt");
File.WriteAllText(path, "Hello");
string text = File.ReadAllText(path);
Console.WriteLine(text);`},
{t:'FileStream Class',d:'Low-level byte stream to a file, with control over mode, access and sharing.',f:'Open~FileMode.Create~1|Bytes~Encode text to byte[]~2|Write~Push bytes to disk~3|Read~Pull bytes back~5-6',s:'0~Create file stream~1~fs=open|1~"Hi" becomes [72,105]~2~bytes=[72,105]|2~Write bytes~3|3~Reopen and read~5-6~~Hi',c:`
using (var fs = new FileStream("a.bin", FileMode.Create)) {
    byte[] bytes = Encoding.UTF8.GetBytes("Hi");
    fs.Write(bytes, 0, bytes.Length);
}
var data = File.ReadAllBytes("a.bin");
Console.WriteLine(Encoding.UTF8.GetString(data));`},
{t:'StreamReader and StreamWriter',d:'Text readers and writers on top of a stream, handling encoding and lines for you.',f:'Writer~Open for text~1|WriteLine~Lines buffered~2-3|Reader~Open for reading~5|ReadLine~One line at a time~6-7',s:'0~Open writer~1|1~Write two lines~2-3|2~Open reader~5|3~Read line 1~6~line=Apple~Apple|3~Read line 2~6~line=Mango~Mango|3~ReadLine returns null at end~6~line=null',c:`
using (var w = new StreamWriter("fruits.txt")) {
    w.WriteLine("Apple");
    w.WriteLine("Mango");
}
using var r = new StreamReader("fruits.txt");
string line;
while ((line = r.ReadLine()) != null) Console.WriteLine(line);`},
{t:'File Class',d:'Static helpers for one-shot file operations: create, copy, move, delete, read all.',f:'Exists~Check first~1|Write~WriteAllLines~2|Append~AppendAllText~3|Copy/Move~Duplicate or rename~4|Delete~Remove~5',c:`
if (!File.Exists("log.txt"))
    File.WriteAllLines("log.txt", new[] { "start" });
File.AppendAllText("log.txt", "more");
File.Copy("log.txt", "backup.txt", overwrite: true);
File.Delete("backup.txt");`},
{t:'TextWriter and TextReader',d:'Abstract bases for text output and input; code against them to write to files, strings or the console.',f:'Abstraction~TextWriter base type~1|File impl~StreamWriter~4|Console impl~Console.Out~5|Same method~Works for both~1-2',c:`
static void Report(TextWriter w) {
    w.WriteLine("Report ready");
}
Report(new StreamWriter("r.txt"));
Report(Console.Out);
TextReader tr = new StringReader("line1");
Console.WriteLine(tr.ReadLine());`},
{t:'BinaryWriter and BinaryReader',d:'Write and read primitive types in binary form, compact and fast.',f:'Writer~Wrap a stream~1|Write~int, string, double~2|Reader~Wrap a stream~4|Read~Same order as written~5',s:'0~Open binary writer~1|1~Write 42, "Asha", 9.5~2|2~Open reader~4|3~Read back in order~5~id=42,name=Asha,score=9.5~42 Asha 9.5',c:`
using (var bw = new BinaryWriter(File.Open("p.bin", FileMode.Create)))
{ bw.Write(42); bw.Write("Asha"); bw.Write(9.5); }
using var br = new BinaryReader(File.OpenRead("p.bin"));
// read in the same order
Console.WriteLine($"{br.ReadInt32()} {br.ReadString()} {br.ReadDouble()}");`},
{t:'StringWriter and StringReader',d:'TextWriter and TextReader backed by an in-memory string instead of a file.',f:'StringWriter~Writes to memory~1|Build~WriteLine many times~2|ToString~Get the text~3|StringReader~Read it back line by line~4',c:`
var sw = new StringWriter();
sw.WriteLine("a"); sw.WriteLine("b");
string all = sw.ToString();
var sr = new StringReader(all);
Console.WriteLine(sr.ReadLine());`},
{t:'FileInfo Class',d:'An object for one file: read its size, dates and extension, then copy, move or delete it.',f:'Create object~new FileInfo(path)~1|Properties~Length, Extension, dates~2-3|Actions~CopyTo, MoveTo, Delete~4',c:`
var fi = new FileInfo("log.txt");
Console.WriteLine($"{fi.Name} {fi.Length} bytes");
Console.WriteLine(fi.LastWriteTime);
fi.CopyTo("log-copy.txt", true);`},
{t:'DirectoryInfo Class',d:'An object for a folder: create it, list files and subfolders, delete it.',f:'Create~Ensure folder exists~2|List files~GetFiles with a pattern~3|Subfolders~GetDirectories~5|Delete~Recursive delete~6',c:`
var dir = new DirectoryInfo("reports");
dir.Create();
foreach (var f in dir.GetFiles("*.txt"))
    Console.WriteLine(f.Name);
var subs = dir.GetDirectories();
// dir.Delete(recursive: true);`}]},
{g:'Asynchronous programming',items:[
{t:'Introduction to Concurrency',d:'Concurrency means making progress on several tasks at once; async frees threads while waiting on I/O.',f:'Sync~Thread blocked while waiting~1|Async~Thread released during wait~3|Parallel~Many cores work at once~5|Result~More throughput~',s:'0~Synchronous download blocks the thread for 2s~1~thread=blocked|1~Async download hands the wait to the OS~3~thread=free|1~The freed thread serves other requests~3~requests served=+50|2~Parallel.For splits CPU work across cores~5~cores=4|3~Same hardware, more work done~',c:`
var html = new WebClient().DownloadString(url);   // blocks

var html2 = await http.GetStringAsync(url);       // frees thread

Parallel.For(0, 4, i => Compute(i));             // CPU parallel`},
{t:'Async and Await in C#',d:'await pauses the method without blocking the thread; the rest runs as a continuation when the task completes.',f:'Main thread~Caller~1|Call async~Method starts synchronously~3|await~Returns to caller, thread free~4|I/O~OS does the work~4|Continuation~Resumes after await~5',s:'0~Main calls GetDataAsync~1~thread=main|1~Runs until the first await~3~~Fetching...|2~await: task not done, control returns to caller~4~thread=free|0~Caller keeps working~2~~Doing other work|3~Network responds after 1s~4~data="{...}"|4~Continuation resumes the method~5~~Got 120 chars',c:`
var t = GetDataAsync();
Console.WriteLine("Doing other work");
async Task GetDataAsync() { Console.WriteLine("Fetching...");
    string data = await new HttpClient().GetStringAsync("https://api.site");
    Console.WriteLine($"Got {data.Length} chars"); }`},
{t:'Task in C#',d:'A Task is a promise of work that will finish later, often on a thread-pool thread.',f:'Create~Task.Run queues work~1|Thread pool~A worker picks it up~1|Running~Status changes~2|Completed~await observes the result~3',s:'0~Task.Run queues a work item~1~status=WaitingToRun|1~A pool thread starts it~1~status=Running|2~Main checks status~2~~Running|3~await waits for completion~3~status=RanToCompletion~Work done',c:`
Task t = Task.Run(() => { Thread.Sleep(500); Console.WriteLine("Work done"); });
Console.WriteLine(t.Status);
await t;`},
{t:'How to Return a Value from Task in C#',d:'Task<T> carries a result; await unwraps it.',f:'Start~Call async method~1|Work~Compute~4|Return~Task<int> completes~5|Await~Unwrap the int~1',s:'0~Start GetTotalAsync~1|1~Simulated delay~4|2~return 250 completes Task<int>~5~task.Result=250|3~await gives total = 250~1~total=250~Total 250',c:`
int total = await GetTotalAsync();
Console.WriteLine($"Total {total}");
async Task<int> GetTotalAsync() {
    await Task.Delay(300);
    return 250;
}`},
{t:'How to Execute Multiple Tasks in C#',d:'Start tasks together, then use WhenAll to wait for every one or WhenAny for the first.',f:'Start A~Begins~1|Start B~Begins at the same time~2|Start C~Begins~3|WhenAll~Waits for all~4|Results~Total time = slowest~5',s:'0~A starts (1s)~1|1~B starts (2s)~2|2~C starts (1.5s)~3|3~WhenAll waits~4|4~All done after 2s, not 4.5s~5~elapsed=2s~3 results',c:`
var a = Fetch("A", 1000);
var b = Fetch("B", 2000);
var c = Fetch("C", 1500);
var all = await Task.WhenAll(a, b, c);
Console.WriteLine($"{all.Length} results");
async Task<string> Fetch(string n, int ms) { await Task.Delay(ms); return n; }`},
{t:'Chaining Tasks by Using Continuation Tasks',d:'ContinueWith runs another task after the first finishes, passing along its result.',f:'Task 1~Get user id~1|Continue~Uses id~2|Task 2~Get orders~2|Continue~Format result~3',s:'0~First task returns 7~1~id=7|1~Continuation receives the result~2|2~Load orders for 7~2~orders=3|3~Final continuation prints~3~~User 7 has 3 orders',c:`
Task.Run(() => 7)
    .ContinueWith(t => (id: t.Result, orders: 3))
    .ContinueWith(t => Console.WriteLine($"User {t.Result.id} has {t.Result.orders} orders"));`},
{t:'ValueTask in C#',d:'A struct alternative to Task that avoids an allocation when the result is often available synchronously.',f:'Call~Request value~1|Cache hit~Return immediately, no allocation~3|Cache miss~Fall back to real async work~4|Await~Same syntax~1',s:'0~GetAsync(1)~1|1~Found in cache, ValueTask wraps the value~3~alloc=0|0~GetAsync(2)~1|2~Not cached, go to DB~4~alloc=Task',c:`
var v = await GetAsync(1);
ValueTask<string> GetAsync(int id) {
    if (cache.TryGetValue(id, out var s)) return new ValueTask<string>(s);
    return new ValueTask<string>(LoadFromDbAsync(id));
}`},
{t:'Asynchronous Streams in C#',d:'IAsyncEnumerable lets you await each item as it arrives, with await foreach.',f:'Producer~async iterator~4|yield~Item 1 ready~7|Consumer~await foreach gets it~1|yield~Next item~7|Done~Stream ends~',s:'0~Consumer starts await foreach~1|1~Producer waits, then yields 1~7~item=1|2~Consumer prints 1~2~~1|3~Producer yields 2~7~item=2|2~Consumer prints 2~2~~2|4~Loop ends~',c:`
await foreach (var n in Numbers())
    Console.WriteLine(n);

async IAsyncEnumerable<int> Numbers() {
    for (int i = 1; i <= 2; i++) {
        await Task.Delay(500);
        yield return i;
    }
}`}]},
{g:'Additional topics',items:[
{t:'Partial Class and Partial Methods in C#',d:'Split one class across files; the compiler merges them. Partial methods are optional hooks.',f:'File A~Declares part 1~1-4|File B~Declares part 2~6-9|Compiler~Merges into one class~|Use~One type at runtime~11',c:`
// Employee.Data.cs
partial class Employee {
    public string Name;
}
// Employee.Logic.cs
partial class Employee {
    public void Show() => Console.WriteLine(Name);
}

// merged
new Employee { Name = "Asha" }.Show();`},
{t:'Sealed Class and Sealed Methods in C#',d:'sealed stops a class from being inherited, or an override from being overridden further.',f:'Base~virtual method~1|Derived~sealed override~2|Further~Cannot override again~3|Class~sealed class cannot be a base~4',c:`
class Animal { public virtual void Speak() { } }
class Dog : Animal { public sealed override void Speak() { } }
// class Puppy : Dog { public override void Speak() { } }  // error
sealed class Config { }
// class MyConfig : Config { }  // error`},
{t:'Extension Methods in C#',d:'Add methods to an existing type without changing it, using a static class and this.',f:'Static class~Holds extensions~1|this param~Marks the target type~3|Call~Looks like an instance method~5|Compiler~Rewrites to a static call~6',s:'0~StringExt is static~1|1~this string s targets string~3|2~"hello".Shout()~5|3~Compiled as StringExt.Shout("hello")~6~~HELLO!',c:`
static class StringExt
{
    public static string Shout(this string s) => s.ToUpper() + "!";
}
Console.WriteLine("hello".Shout());
// same as StringExt.Shout("hello")`},
{t:'Static Class in C#',d:'A class with only static members that cannot be instantiated; ideal for helpers.',f:'Declare~static class~1|Members~All static~3|Call~ClassName.Method()~5|No new~Cannot create objects~6',c:`
static class MathHelper
{
    public static double Square(double x) => x * x;
}
Console.WriteLine(MathHelper.Square(4));
// new MathHelper(); // error`},
{t:'Variable Reference and Instance of a Class in C#',d:'A variable holds a reference; the instance is the object on the heap. Several variables can point to one instance.',f:'Variable~Lives on the stack~1|new~Creates the instance~2|Reference~Variable stores address~2|Share~Second variable, same object~3',s:'0~Declare c1, no object yet~1~c1=null|1~new Car() on the heap~2|2~c1 points to it~2~c1=-> Car#1|3~c2 = c1 shares it~3~c2=-> Car#1|3~c2.Color = Red changes Car#1~4~~c1.Color=Red',c:`
Car c1;
c1 = new Car();
Car c2 = c1;
c2.Color = "Red"; Console.WriteLine($"c1.Color={c1.Color}");
class Car { public string Color; }`}]}]},
{id:'oops',name:'OOP',groups:[{g:'Introduction',items:[
{t:'Object Oriented Programming (OOPs) in C#',d:'Model software as objects with state and behaviour, built on four pillars.',f:'Encapsulation~Hide data behind methods~|Abstraction~Show only what matters~|Inheritance~Reuse a base class~|Polymorphism~One call, many forms~',c:`
abstract class Shape { public abstract double Area(); }      // abstraction
class Circle : Shape {                                       // inheritance
    private double _r;                                       // encapsulation
    public Circle(double r) => _r = r;
    public override double Area() => Math.PI * _r * _r;      // polymorphism
}`},
{t:'Class and Objects in C#',d:'A class is a blueprint; an object is a real instance created with new.',f:'Class~Blueprint~1-5|new~Allocate object~6|Object 1~Own state~6|Object 2~Own state~7|Call~Behaviour runs~8',s:'0~Car blueprint~1-5|1~new Car { Brand=Tata }~6|2~car1 has its own data~6~car1.Brand=Tata|3~car2 separate~7~car2.Brand=Kia|4~Drive uses each object~8~~Tata is driving',c:`
class Car
{
    public string Brand;
    public void Drive() => Console.WriteLine($"{Brand} is driving");
}
var car1 = new Car { Brand = "Tata" };
var car2 = new Car { Brand = "Kia" };
car1.Drive();`},
{t:'Constructors in C#',d:'Special method that runs when an object is created, to set initial state.',f:'new~Allocate memory~6|Fields~Default values~3|Constructor~Runs your init~4|Ready~Object usable~7',s:'0~new Account(500)~6|1~Memory zeroed~3~Balance=0|2~Constructor sets Balance~4~Balance=500|3~Ready~7~~500',c:`
class Account
{
    public decimal Balance;
    public Account(decimal start) { Balance = start; }
}
var acc = new Account(500);
Console.WriteLine(acc.Balance);`},
{t:'Types of Constructors in C#',d:'Default, parameterized, copy, static and private constructors, plus chaining with this().',f:'Default~No parameters~3|Parameterized~Takes values~4|Chaining~this(...) reuses another~3|Copy~From another object~5|Static~Once per type~6',c:`
class Point {
    public int X, Y;
    public Point() : this(0, 0) { }
    public Point(int x, int y) { X = x; Y = y; }
    public Point(Point p) : this(p.X, p.Y) { }
    static Point() { Console.WriteLine("Type loaded"); }
}`},
{t:'Why We Need Constructors in C#',d:'Constructors guarantee an object starts valid, with required data and checks.',f:'Without~Object may be half-filled~1-2|With~Required data enforced~4|Validate~Reject bad input~6|Valid~Always usable~9',c:`
var u = new User();
// u.Email is null - invalid state
class User {
    public User(string email) {
        if (!email.Contains("@"))
            throw new ArgumentException("Invalid email");
        Email = email;
    }
    public string Email { get; }
}`},
{t:'Static vs Non-Static Constructors in C#',d:'Static constructor runs once before first use of the type; instance constructor runs for each new.',f:'First use~Type touched~7|Static ctor~Runs once~3|Instance ctor~Runs per object~4|Second new~Only instance ctor~8',s:'0~First new Logger()~7|1~Static ctor runs once~3~~static|2~Instance ctor~4~~instance|3~Second new: static skipped~8~~instance',c:`
class Logger
{
    static Logger() => Console.WriteLine("static");
    public Logger() => Console.WriteLine("instance");
}

new Logger();
new Logger();`},
{t:'Private Constructors in C#',d:'Block outside creation; used for singletons and static factory methods.',f:'Private ctor~No new from outside~3|Static field~Holds one instance~4|Instance prop~Creates on first use~4|Callers~Always get the same object~6',s:'0~new Settings() is blocked~3|1~First Settings.Instance creates the object~4~instance=#1|3~Second call returns same #1~7~~same: True',c:`
class Settings
{
    private Settings() { }
    public static Settings Instance { get; } = new Settings();
}
var a = Settings.Instance; var b = Settings.Instance;
Console.WriteLine($"same: {ReferenceEquals(a, b)}");`},
{t:'Destructors in C#',d:'A finalizer (~Class) runs when the GC collects the object; timing is not deterministic, so prefer IDisposable.',f:'Unreachable~No references left~6|GC runs~Finds object~|Finalizer queue~~Class() scheduled~4|Freed~Memory reclaimed on next pass~',c:`
class Resource
{
    public Resource() => Console.WriteLine("Created");
    ~Resource() => Console.WriteLine("Finalized");
}
new Resource();  // becomes unreachable
GC.Collect();`},
{t:'Garbage Collection in C#.NET',d:'The GC frees heap objects that nothing references, using generations 0, 1 and 2.',f:'Gen 0~New objects~1|Collect~Mark reachable from roots~|Survivors~Promoted to Gen 1~|Gen 2~Long-lived objects~|Free~Compact memory~',s:'0~Allocate 3 objects in Gen 0~1~gen0=[A,B,C]|1~A and C still referenced, B is not~2~roots=A,C|1~Gen 0 full: GC marks and sweeps~|2~A and C promoted to Gen 1~~gen0=[],gen1=[A,C]|3~Survives again: Gen 2~~gen2=[A]|4~Memory compacted~',c:`
var a = new object(); var b = new object(); var c = new object();
b = null;  // b is now garbage
GC.Collect();
Console.WriteLine(GC.GetGeneration(a)); // 1`},
{t:'Access Specifiers in C#',d:'Control who can see a member: public, private, protected, internal and combinations.',f:'public~Everyone~3|private~Same class only~4|protected~Class and children~5|internal~Same assembly~6|protected internal~Child or same assembly~7',c:`
class Bank
{
    public string Name;
    private decimal _vault;
    protected void Audit() { }
    internal int BranchCode;
    protected internal string Region;
}`},
{t:'Encapsulation in C#',d:'Keep fields private and expose controlled methods or properties so the object protects its rules.',f:'Private field~Hidden balance~3|Public method~Only way in~4|Rule check~Reject invalid~5|State~Always valid~6',s:'0~_balance hidden~3~_balance=0|1~Deposit(100)~9|2~Amount > 0, ok~5|3~Balance updated~6~_balance=100|1~Deposit(-50)~10|2~Rejected~5~~Invalid amount',c:`
class Wallet
{
    private decimal _balance;
    public void Deposit(decimal amt) {
        if (amt <= 0) { Console.WriteLine("Invalid amount"); return; }
        _balance += amt; }
}
var w = new Wallet();
w.Deposit(100);
w.Deposit(-50);`},
{t:'Abstraction in C#',d:'Expose what an object does and hide how, through abstract classes or interfaces.',f:'Caller~Uses IPayment~6|Contract~Pay(amount)~1|Hidden impl~UPI details~3|Result~Paid~3',c:`
interface IPayment { void Pay(decimal a); }
class UpiPayment : IPayment {
    public void Pay(decimal a) => Console.WriteLine($"UPI paid {a}");
}

IPayment p = new UpiPayment();
p.Pay(250);`},
{t:'Inheritance in C#',d:'A derived class reuses and extends a base class. Base constructor runs first.',f:'new Dog~Create~6|Base ctor~Animal() runs first~1|Derived ctor~Dog() runs~3|Use~Base and own members~7',s:'0~new Dog()~6|1~Animal ctor first~1~~Animal created|2~Dog ctor next~3~~Dog created|3~Eat from base~7~~Eating|3~Bark from Dog~7~~Woof',c:`
class Animal { public Animal() => Console.WriteLine("Animal created");
    public void Eat() => Console.WriteLine("Eating"); }
class Dog : Animal { public Dog() => Console.WriteLine("Dog created");
    public void Bark() => Console.WriteLine("Woof"); }

var d = new Dog();
d.Eat(); d.Bark();`},
{t:'Types of Inheritance in C#',d:'Single, multilevel and hierarchical inheritance for classes; multiple inheritance only through interfaces.',f:'Single~B : A~2|Multilevel~C : B : A~3|Hierarchical~D and E : A~4|Multiple~Via interfaces~6',c:`
class A { }
class B : A { }           // single
class C : B { }           // multilevel
class D : A { } class E : A { }   // hierarchical
interface IFly { } interface ISwim { }
class Duck : A, IFly, ISwim { }   // multiple via interfaces`},
{t:'How to use Inheritance in Application Development',d:'Pull shared fields and behaviour into a base class, then specialise in derived classes.',f:'Find common~Id, Name, Pay~1|Base class~Employee~1|Derived~Manager adds Bonus~5|Reuse~Process all as Employee~8',c:`
abstract class Employee {
    public string Name;
    public virtual decimal Pay() => 50000;
}
class Manager : Employee {
    public override decimal Pay() => base.Pay() + 20000;
}
foreach (Employee e in new Employee[] { new Manager { Name = "Asha" } })
    Console.WriteLine($"{e.Name}: {e.Pay()}");`},
{t:'Abstract Class and Abstract Methods in C#',d:'An abstract class cannot be created directly and can force children to implement abstract methods.',f:'Abstract~Cannot new~1|Concrete member~Shared code~3|Abstract method~No body~2|Child~Must implement~6',c:`
abstract class Report {
    public abstract string Body();
    public void Print() => Console.WriteLine($"== {Body()} ==");
}
class SalesReport : Report {
    public override string Body() => "Sales 1.2M";
}
new SalesReport().Print();`},
{t:'How to Use Abstract Classes and Methods in C# Application',d:'Template method pattern: the base defines the steps, children fill in the details.',f:'Run~Base template~2|Step 1~Connect (shared)~3|Step 2~Export (abstract)~4|Step 3~Close (shared)~5',s:'0~Run() called on CsvExporter~10|1~Connect from base~3~~Connect|2~Export from child~4~~Writing CSV|3~Close from base~5~~Close',c:`
abstract class Exporter {
    public void Run() {
        Console.WriteLine("Connect");
        Export();
        Console.WriteLine("Close"); }
    protected abstract void Export();
}
class CsvExporter : Exporter {
    protected override void Export() => Console.WriteLine("Writing CSV"); }
new CsvExporter().Run();`},
{t:'Interface in C#',d:'A contract of members a class promises to implement; a class can implement many.',f:'Interface~Contract~1|Implement~Class fulfils~2|Reference~Variable of interface type~5|Swap~Any implementation fits~6',c:`
interface INotifier { void Send(string msg); }
class EmailNotifier : INotifier { public void Send(string m) => Console.WriteLine($"Email: {m}"); }
class SmsNotifier : INotifier { public void Send(string m) => Console.WriteLine($"SMS: {m}"); }

INotifier n = new EmailNotifier(); n.Send("Hi");
n = new SmsNotifier(); n.Send("Hi");`},
{t:'Polymorphism in C#',d:'One call, many behaviours: compile-time (overloading) and runtime (overriding).',f:'Base ref~Shape s~6|Runtime type~Circle or Square~6|Virtual call~Picks override~7|Result~Different output~7',s:'0~Loop over Shape[]~6|1~Actual object is Circle~6|2~Draw() resolves to Circle.Draw~7~~Circle|1~Next object is Square~6|2~Resolves to Square.Draw~7~~Square',c:`
class Shape { public virtual void Draw() => Console.WriteLine("Shape"); }
class Circle : Shape { public override void Draw() => Console.WriteLine("Circle"); }
class Square : Shape { public override void Draw() => Console.WriteLine("Square"); }

Shape[] shapes = { new Circle(), new Square() };
foreach (Shape s in shapes)
    s.Draw();`},
{t:'Method Overloading in C#',d:'Same method name, different parameter lists; the compiler picks one at compile time.',f:'Call~Add(2, 3.5)~6|Match~Compare signatures~|Pick~Add(double, double)~3|Run~Return 5.5~3',s:'0~Add(2, 3)~6|2~Two ints: Add(int,int)~2~~5|0~Add(2.0, 3.5)~7|2~Doubles: Add(double,double)~3~~5.5|0~Add(1,2,3)~8|2~Three params~4~~6',c:`
class Calc {
    public int Add(int a, int b) => a + b;
    public double Add(double a, double b) => a + b;
    public int Add(int a, int b, int c) => a + b + c;
}
var c = new Calc(); Console.WriteLine(c.Add(2, 3));
Console.WriteLine(c.Add(2.0, 3.5));
Console.WriteLine(c.Add(1, 2, 3));`},
{t:'Operator Overloading in C#',d:'Define what +, == and other operators mean for your own types.',f:'Expression~a + b~6|Lookup~operator + on Money~3|Run~Add amounts~3|Result~New Money~7',s:'0~m1 + m2~6|1~Compiler finds Money.operator +~3|2~100 + 50~3|3~New Money(150)~7~total=150~150',c:`
record Money(decimal Amount)
{
    public static Money operator +(Money a, Money b) => new(a.Amount + b.Amount);
}
var m1 = new Money(100); var m2 = new Money(50);
var total = m1 + m2;
Console.WriteLine(total.Amount);`},
{t:'Method Overriding in C#',d:'A derived class replaces a virtual base method with override; the runtime type decides which runs.',f:'virtual~Base allows override~1|override~Child replaces~2|base ref~Animal a = new Cat()~4|Call~Cat version runs~5',c:`
class Animal { public virtual string Sound() => "..."; }
class Cat : Animal { public override string Sound() => "Meow"; }

Animal a = new Cat();
Console.WriteLine(a.Sound());   // Meow`},
{t:'Method Hiding in C#',d:'new hides a base method instead of overriding it; the reference type decides which runs.',f:'Base method~Not virtual~1|new~Child hides~2|Base ref~Calls base version~4|Child ref~Calls child version~5',s:'2~Parent p = new Child()~4|2~p.Show() uses Parent~4~~Parent|3~Child c~5|3~c.Show() uses Child~5~~Child',c:`
class Parent { public void Show() => Console.WriteLine("Parent"); }
class Child : Parent { public new void Show() => Console.WriteLine("Child"); }

Parent p = new Child(); p.Show();
Child c = new Child(); c.Show();`}]}]},
{id:'aspnet',name:'ASP.NET Core',groups:[{g:'ASP.NET Core',items:[
{t:'Introduction to ASP.NET Core Framework',d:'Cross-platform, open-source, high-performance framework for web apps and APIs.',f:'Browser~Sends HTTP request~|Kestrel~Receives it~|Middleware~Pipeline processes~3|Endpoint~Your code~4|Response~Back to browser~',c:`
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
app.UseHttpsRedirection();
app.MapGet("/", () => "Hello ASP.NET Core");
app.Run();`},
{t:'ASP.NET Core Environment Setup',d:'Install the .NET SDK, an editor and check your setup with the CLI.',f:'Install SDK~dotnet.microsoft.com~1|Verify~dotnet --version~2|Editor~VS Code + C# Dev Kit~3|Trust cert~HTTPS dev certificate~4',c:`
# install .NET SDK from dotnet.microsoft.com
dotnet --version
code --install-extension ms-dotnettools.csdevkit
dotnet dev-certs https --trust`},
{t:'Creating ASP.NET Core Web Application',d:'Scaffold, run and open a new web project.',f:'Template~dotnet new webapi or mvc~1|Run~dotnet run~3|Listen~Kestrel on localhost~3|Browse~Open the URL~4',c:`
dotnet new webapi -n ShopApi
cd ShopApi
dotnet run
# Now listening on: https://localhost:7001`},
{t:'ASP.NET Core Project File',d:'The .csproj declares the SDK, target framework and NuGet packages.',f:'Sdk~Web SDK adds web tooling~1|TargetFramework~net9.0~3|Nullable~Compiler options~4|Packages~PackageReference~7',c:`
<Project Sdk="Microsoft.NET.Sdk.Web">
  <PropertyGroup>
    <TargetFramework>net9.0</TargetFramework>
    <Nullable>enable</Nullable>
  </PropertyGroup>
  <ItemGroup>
    <PackageReference Include="Swashbuckle.AspNetCore" Version="6.6.2" />
  </ItemGroup>
</Project>`},
{t:'ASP.NET Core Main Method',d:'Program.cs builds the host: configure services, build the app, set up the pipeline, run.',f:'CreateBuilder~Config, logging, DI~1|Services~Register dependencies~2|Build~Create app~3|Pipeline~Add middleware~4-5|Run~Start listening~6',c:`
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
var app = builder.Build();
app.UseAuthorization();
app.MapControllers();
app.Run();`},
{t:'ASP.NET Core InProcess Hosting',d:'The app runs inside the IIS worker process (w3wp.exe) for best performance on IIS.',f:'Request~Hits IIS~|IIS~w3wp.exe~|ASP.NET Core Module~Hosts app in-process~2|App~IISHttpServer handles it~|Response~Same process~',c:`
<PropertyGroup>
  <AspNetCoreHostingModel>InProcess</AspNetCoreHostingModel>
</PropertyGroup>
// no Kestrel hop: IIS calls the app directly`},
{t:'Owin',d:'Open Web Interface for .NET: a spec that decouples the web server from the application.',f:'Server~Any host~|OWIN interface~Func of environment dictionary~|Middleware~Components chained~|App~Framework agnostic~',c:`
// OWIN app delegate signature
using AppFunc = Func<IDictionary<string, object>, Task>;
// environment holds owin.RequestPath, owin.ResponseBody ...`},
{t:'Katana',d:'Microsoft\'s OWIN implementation for classic ASP.NET; the idea that evolved into ASP.NET Core middleware.',f:'Host~IIS or self-host~|Katana~OWIN runtime~|Startup~Configuration(IAppBuilder)~1|Middleware~app.Use~3',c:`
public class Startup {
    public void Configuration(IAppBuilder app) {
        app.Use(async (ctx, next) => { await next(); });
        app.Run(ctx => ctx.Response.WriteAsync("Hello Katana"));
    }
}`},
{t:'Kestrel Web Server in ASP.NET Core',d:'The fast, cross-platform web server built into ASP.NET Core.',f:'Socket~TCP connection~|Kestrel~Parses HTTP~2|HttpContext~Built for the request~|Pipeline~Passed to middleware~',c:`
var builder = WebApplication.CreateBuilder(args);
builder.WebHost.ConfigureKestrel(o => {
    o.ListenAnyIP(5000);
    o.Limits.MaxRequestBodySize = 10_000_000;
});`},
{t:'ASP.NET Core OutOfProcess Hosting',d:'IIS acts as a reverse proxy and forwards requests to a separate Kestrel process.',f:'Request~Hits IIS~|IIS~Reverse proxy~|Forward~HTTP to Kestrel~2|Kestrel~dotnet.exe runs app~|Response~Back through IIS~',c:`
<PropertyGroup>
  <AspNetCoreHostingModel>OutOfProcess</AspNetCoreHostingModel>
</PropertyGroup>`},
{t:'ASP.NET Core launchSettings.json file',d:'Local development profiles: URLs, environment variables and how to launch. Not used in production.',f:'Profile~http, https, IIS Express~3|URLs~applicationUrl~5|Env~ASPNETCORE_ENVIRONMENT~7|Launch~dotnet run picks a profile~',c:`
{
  "profiles": {
    "https": {
      "commandName": "Project",
      "applicationUrl": "https://localhost:7001",
      "environmentVariables": {
        "ASPNETCORE_ENVIRONMENT": "Development"
      }
    }
  }
}`},
{t:'ASP.NET Core Startup Class',d:'Older pattern (before .NET 6): ConfigureServices registers services, Configure builds the pipeline.',f:'Host~Calls Startup~|ConfigureServices~Register DI~2|Configure~Middleware order~4|Ready~App starts~',c:`
public class Startup {
    public void ConfigureServices(IServiceCollection services)
        => services.AddControllers();
    public void Configure(IApplicationBuilder app) {
        app.UseRouting();
        app.UseEndpoints(e => e.MapControllers());
    }
}`},
{t:'ASP.NET Core appsettings.json file',d:'Configuration in JSON, layered by environment and overridable by env vars and command line.',f:'appsettings.json~Base values~1-4|Env file~appsettings.Development.json overrides~|Env vars~Override again~|Read~IConfiguration~6',c:`
{
  "ConnectionStrings": { "Default": "Server=.;Database=Shop" },
  "Features": { "Discount": true }
}
// Program.cs
var cs = builder.Configuration.GetConnectionString("Default");`},
{t:'ASP.NET Core Middleware',d:'Components that each handle the request, optionally call next(), then handle the response.',f:'Request~Enters~|MW 1 in~Logging before next~2|MW 2 in~Auth check~5|Endpoint~Handler runs~7|MW 2 out~After next~5|MW 1 out~Logging after~3',s:'0~GET /hello arrives~|1~Logger runs before next()~2~~--> GET /hello|2~Auth middleware checks the token~5|3~Endpoint writes response~7~status=200|4~Control returns up the chain~5|5~Logger runs after next()~3~~<-- 200',c:`
app.Use(async (ctx, next) => {
    Console.WriteLine($"--> {ctx.Request.Method} {ctx.Request.Path}");
    await next(); Console.WriteLine($"<-- {ctx.Response.StatusCode}");
});
app.UseAuthentication();

app.MapGet("/hello", () => "Hi");`},
{t:'ASP.NET Core Request Processing Pipeline',d:'Order matters: exception handling, HTTPS, static files, routing, auth, then endpoints.',f:'Exception~Catches errors below~1|HTTPS~Redirect~2|Static files~Short-circuit for files~3|Routing~Match endpoint~4|Auth~Who and allowed?~5-6|Endpoint~Controller action~7',s:'0~Request enters~1|1~http redirected to https~2|2~Not a file, continue~3|3~Route /api/orders matched~4|4~Token valid, user allowed~5-6|5~OrdersController.Get runs~7~status=200',c:`
app.UseExceptionHandler("/error");
app.UseHttpsRedirection();
app.UseStaticFiles();
app.UseRouting();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();`},
{t:'wwwroot folder in ASP.NET Core',d:'The web root: only files in wwwroot are served as static files.',f:'Request~/css/site.css~|Static MW~Looks in wwwroot~1|Found~wwwroot/css/site.css~|Served~Pipeline short-circuits~',c:`
app.UseStaticFiles();
// wwwroot/
//   css/site.css   -> /css/site.css
//   js/app.js      -> /js/app.js
//   images/logo.png`},
{t:'Static Files Middleware in ASP.NET Core',d:'Serves files from wwwroot directly and ends the pipeline without running controllers.',f:'Request~GET /logo.png~|UseStaticFiles~File exists?~1|Yes~Return file, stop~|No~Call next~2',c:`
app.UseStaticFiles();
app.UseRouting();
// extra folder
app.UseStaticFiles(new StaticFileOptions {
    FileProvider = new PhysicalFileProvider(Path.Combine(builder.Environment.ContentRootPath, "docs")),
    RequestPath = "/docs" });`},
{t:'Configuring Default Page in ASP.NET Core',d:'UseDefaultFiles rewrites / to index.html; it must come before UseStaticFiles.',f:'Request~GET /~|DefaultFiles~Rewrite to /index.html~1|StaticFiles~Serve it~2|Response~index.html~',c:`
app.UseDefaultFiles();   // / -> /index.html
app.UseStaticFiles();
// or both: app.UseFileServer();`},
{t:'Developer Exception Page Middleware in ASP.NET Core',d:'Shows a detailed error page with stack trace in Development only.',f:'Error~Thrown in endpoint~5|Bubble up~To exception MW~|Dev?~Show stack trace page~2|Prod~Generic error handler~3',c:`
if (app.Environment.IsDevelopment())
    app.UseDeveloperExceptionPage();
else app.UseExceptionHandler("/error");

app.MapGet("/boom", () => { throw new Exception("Boom"); });`},
{t:'ASP.NET Core Command Line Interface',d:'The dotnet CLI creates, builds, runs, tests and publishes projects.',f:'new~Scaffold~1|add package~NuGet~2|build~Compile~3|watch~Hot reload~4|publish~Release output~5',c:`
dotnet new webapi -n Api
dotnet add package Serilog.AspNetCore
dotnet build
dotnet watch run
dotnet publish -c Release -o ./out`},
{t:'ASP.NET Core Dependency Injection',d:'The built-in container creates services and injects them into constructors, with transient, scoped or singleton lifetimes.',f:'Register~AddScoped interface to class~1|Request~Controller needed~|Resolve~Container builds dependencies~|Inject~Passed into constructor~5|Dispose~Scoped ends with request~',s:'0~IEmailService registered as Scoped~1|1~Request hits OrdersController~|2~Container sees it needs IEmailService~|2~Creates SmtpEmailService for this request~~email=SmtpEmailService#1|3~Injected into the constructor~5|4~Request ends, scoped instance disposed~~email=(disposed)',c:`
builder.Services.AddScoped<IEmailService, SmtpEmailService>();
// Transient: new every time | Scoped: per request | Singleton: one for app
public class OrdersController : ControllerBase {
    private readonly IEmailService _email;
    public OrdersController(IEmailService email) => _email = email;
}`}]}]},
{id:'webapi',name:'Web API',groups:[
{g:'RESTful API guidelines',items:[
{t:'Restful Api Guide line',d:'Resources as nouns, HTTP verbs as actions, proper status codes, versioning and pagination.',f:'Resource~/api/orders~1|Verb~GET POST PUT DELETE~1-5|Status~200 201 204 400 404~|Versioning~/api/v1~6|Paging~?page=2&size=20~7',c:`
GET    /api/orders          200 list
GET    /api/orders/42       200 or 404
POST   /api/orders          201 Created + Location
PUT    /api/orders/42       204 No Content
DELETE /api/orders/42       204
GET    /api/v1/orders       versioning
GET    /api/orders?page=2&size=20`}]},
{g:'Basics',items:[
{t:'What is Web API?',d:'An HTTP service that returns data (usually JSON) for browsers, mobile apps and other services.',f:'Client~App or browser~|HTTP request~GET /api/products~|API~Controller action~4|JSON~Serialized data~4|Client~Renders it~',c:`
[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase {
    [HttpGet] public IActionResult Get() => Ok(new[] { "Pen", "Book" });
}`},
{t:'Create Web API Project in Visual Studio code',d:'Use the CLI to scaffold a controllers-based Web API and open it in VS Code.',f:'Scaffold~dotnet new webapi~1|Open~code .~2|Files~Controllers, Program.cs~|Run~dotnet watch~3',c:`
dotnet new webapi --use-controllers -n ShopApi
cd ShopApi && code .
dotnet watch run`},
{t:'Test Web API',d:'Call endpoints with Swagger UI, a .http file, curl or Postman.',f:'Swagger~Try it out in browser~1|.http file~REST Client in VS Code~2|curl~Command line~4|Check~Status and body~',c:`
https://localhost:7001/swagger
### ShopApi.http
GET https://localhost:7001/api/products
# curl
curl -k https://localhost:7001/api/products`},
{t:'Web API Controllers',d:'Classes deriving ControllerBase with [ApiController] get model validation and binding conventions.',f:'Attribute~[ApiController]~1|Route~[Route]~2|Action~[HttpGet] method~5|Result~ActionResult~5',c:`
[ApiController]
[Route("api/[controller]")]
public class OrdersController : ControllerBase
{
    [HttpGet("{id}")]
    public ActionResult<Order> Get(int id) => Ok(new Order(id));
}`},
{t:'Configure Web API',d:'Register controllers, JSON options, CORS and Swagger in Program.cs.',f:'Controllers~AddControllers~1|JSON~Naming, enums~2|CORS~Allow front-end origin~3|Map~MapControllers~6',c:`
builder.Services.AddControllers()
    .AddJsonOptions(o => o.JsonSerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase);
builder.Services.AddCors(o => o.AddPolicy("web", p => p.WithOrigins("http://localhost:4200").AllowAnyHeader()));
var app = builder.Build();
app.UseCors("web");
app.MapControllers();`},
{t:'Routing in ASP.NET Web API',d:'Attribute routes map URLs and verbs to actions, with constraints like {id:int}.',f:'URL~GET /api/orders/7~|Route table~Match template~|Constraint~id:int ok~4|Action~GetById(7)~5',s:'0~Request GET /api/orders/7~|1~Controller route api/orders matches~1|2~{id:int} accepts 7~4|3~GetById(7) runs~5~id=7|0~GET /api/orders/abc~|2~Constraint fails~4~~404 Not Found',c:`
[Route("api/orders")]
public class OrdersController : ControllerBase
{
    [HttpGet("{id:int}")]
    public IActionResult GetById(int id) => Ok(id);
}`},
{t:'Parameter Binding in ASP.NET Web API',d:'Values come from route, query, body, header or form; attributes make the source explicit.',f:'Route~[FromRoute] id~2|Query~[FromQuery] page~3|Body~[FromBody] dto~4|Header~[FromHeader]~5',s:'0~PUT /api/items/5?notify=true~2~id=5|1~Query string~3~notify=true|2~JSON body deserialized~4~dto.Name=Pen|3~Header read~5~tenant=acme',c:`
[HttpPut("{id}")]
public IActionResult Update([FromRoute] int id,
    [FromQuery] bool notify,
    [FromBody] ItemDto dto,
    [FromHeader(Name = "X-Tenant")] string tenant) => NoContent();`},
{t:'Return Types of Web API Action Method',d:'Return a type, IActionResult or ActionResult<T> to control both data and status code.',f:'Specific type~Always 200~1|IActionResult~Any status~2|ActionResult<T>~Typed + status~4|Response~Serialized~',c:`
public List<Item> All() => _items;
public IActionResult Get(int id) =>
    _items.Any(i => i.Id == id) ? Ok(_items.First(i => i.Id == id)) : NotFound();
public ActionResult<Item> Find(int id) => _items.FirstOrDefault(i => i.Id == id) ?? (ActionResult<Item>)NotFound();`},
{t:'Request, Response Formats in ASP.NET Web API',d:'Content-Type says what the client sends; Accept says what it wants back.',f:'Request~Content-Type: application/json~2|Model binding~Read body~|Action~Returns object~|Response~Accept decides format~3',c:`
POST /api/items
Content-Type: application/json
Accept: application/json

{ "name": "Pen", "price": 10 }`},
{t:'Media Type Formatters in ASP.NET Web API',d:'Formatters convert objects to and from JSON, XML and other formats through content negotiation.',f:'Accept header~application/xml~|Negotiate~Find a formatter~|XML formatter~Serialize~2|Response~XML body~',c:`
builder.Services.AddControllers(o => o.RespectBrowserAcceptHeader = true)
    .AddXmlSerializerFormatters();`},
{t:'Web API Filters',d:'Run code before or after actions: authorization, action, exception and result filters.',f:'Auth filter~Allowed?~|Action before~OnActionExecuting~3|Action~Runs~|Action after~OnActionExecuted~4|Exception~If thrown~',s:'0~Authorization filter passes~|1~LogFilter: before action~3~~Before Get|2~Action executes~~status=200|3~LogFilter: after action~4~~After Get',c:`
public class LogFilter : IActionFilter
{
    public void OnActionExecuting(ActionExecutingContext c) => Console.WriteLine($"Before {c.ActionDescriptor.DisplayName}");
    public void OnActionExecuted(ActionExecutedContext c) => Console.WriteLine("After");
}
builder.Services.AddControllers(o => o.Filters.Add<LogFilter>());`},
{t:'Configure Dependency Injection in ASP.NET Web API',d:'Register repositories and services, then take them in controller constructors.',f:'Interface~IProductRepo~1|Register~AddScoped~3|Controller~Constructor param~5|Use~_repo.GetAll()~6',c:`
public interface IProductRepo { IEnumerable<Product> GetAll(); }
public class ProductRepo : IProductRepo { /* EF Core */ }
builder.Services.AddScoped<IProductRepo, ProductRepo>();
public class ProductsController : ControllerBase {
    private readonly IProductRepo _repo; public ProductsController(IProductRepo r) => _repo = r;
    [HttpGet] public IActionResult Get() => Ok(_repo.GetAll());
}`}]},
{g:'Create and consume Web API',items:[
{t:'Create Web API for CRUD',d:'One controller with endpoints to create, read, update and delete a resource.',f:'Model~Product~1|Store~List or DbContext~2|Endpoints~GET POST PUT DELETE~|Status codes~Match each result~',c:`
public record Product(int Id, string Name, decimal Price);
static List<Product> _db = new();
// GET    api/products        -> 200
// GET    api/products/{id}   -> 200 / 404
// POST   api/products        -> 201
// PUT    api/products/{id}   -> 204 / 404
// DELETE api/products/{id}   -> 204 / 404`},
{t:'Implement Get Method',d:'Return all items or one by id, with 404 when not found.',f:'Request~GET /api/products/2~|Route~id = 2~1|Lookup~Find in store~2|Found?~Return 200 or 404~3',s:'0~GET /api/products/2~|1~id bound from route~1~id=2|2~Search the list~2~p=Pen|3~Found, 200 OK with JSON~3~~200 {"id":2,"name":"Pen"}',c:`
[HttpGet("{id}")] public IActionResult Get(int id) {
    var p = _db.FirstOrDefault(x => x.Id == id);
    return p is null ? NotFound() : Ok(p);
}
[HttpGet] public IActionResult GetAll() => Ok(_db);`},
{t:'Implement Post Method',d:'Create an item from the body and return 201 with its location.',f:'Request~POST with JSON~|Validate~ModelState~2|Save~Add to store~3|201~CreatedAtAction~4',s:'0~POST {name:"Pen", price:10}~|1~[ApiController] validates the model~2|2~New id assigned and saved~3~id=3|3~201 Created, Location header~4~~201 Location: /api/products/3',c:`
[HttpPost] public IActionResult Create(Product p) {
    // invalid model -> automatic 400
    var saved = p with { Id = _db.Count + 1 }; _db.Add(saved);
    return CreatedAtAction(nameof(Get), new { id = saved.Id }, saved);
}`},
{t:'Implement Put Method',d:'Replace an existing item; 404 if missing, 204 on success.',f:'Request~PUT /api/products/3~|Find~Existing item?~2|Replace~Update fields~3|204~No Content~4',c:`
[HttpPut("{id}")] public IActionResult Update(int id, Product p) {
    var i = _db.FindIndex(x => x.Id == id); if (i < 0) return NotFound();
    _db[i] = p with { Id = id };
    return NoContent();
}`},
{t:'Implement Delete Method',d:'Remove an item by id; 404 if missing, 204 on success.',f:'Request~DELETE /api/products/3~|Find~Exists?~2|Remove~Delete~3|204~No Content~3',c:`
[HttpDelete("{id}")] public IActionResult Delete(int id) {
    var p = _db.FirstOrDefault(x => x.Id == id); if (p is null) return NotFound();
    _db.Remove(p); return NoContent();
}`}]},
{g:'Consume Web API',items:[
{t:'Consume Web API using HttpClient',d:'Call APIs from C# with a typed HttpClient registered through IHttpClientFactory.',f:'Register~AddHttpClient with base URL~1|Inject~Typed client~2|Send~HTTP request~4|Deserialize~JSON to object~4',c:`
builder.Services.AddHttpClient<ProductClient>(c => c.BaseAddress = new Uri("https://localhost:7001/"));
public class ProductClient(HttpClient http)
{
    public Task<List<Product>?> All() => http.GetFromJsonAsync<List<Product>>("api/products");
}`},
{t:'Implement Get Method (client)',d:'GetFromJsonAsync sends GET and deserializes the JSON response.',f:'Client~Call GetFromJsonAsync~1|Network~GET request~|API~Returns JSON~|Object~Product instance~2',s:'0~Call http.GetFromJsonAsync~1|1~GET /api/products/2 sent~|2~API returns 200 + JSON~~status=200|3~JSON deserialized into Product~2~p.Name=Pen~Pen',c:`
var p = await http.GetFromJsonAsync<Product>("api/products/2");
Console.WriteLine(p?.Name);`},
{t:'Implement Post Method (client)',d:'PostAsJsonAsync serializes an object and sends it; check the status code.',f:'Object~new Product~1|Serialize~To JSON~2|POST~Send~2|Check~EnsureSuccessStatusCode~3',c:`
var p = new Product(0, "Book", 250);
var res = await http.PostAsJsonAsync("api/products", p);
res.EnsureSuccessStatusCode();
Console.WriteLine(res.Headers.Location);`},
{t:'Implement Put Method (client)',d:'PutAsJsonAsync sends the updated object to the item URL.',f:'Update~Change object~1|PUT~Send to /api/products/3~2|204~Success~3',c:`
var updated = new Product(3, "Book", 199);
var res = await http.PutAsJsonAsync("api/products/3", updated);
Console.WriteLine(res.StatusCode);  // NoContent`},
{t:'Implement Delete Method (client)',d:'DeleteAsync removes the resource; handle 404.',f:'DELETE~Send~1|Response~204 or 404~2|Handle~Show result~2',c:`
var res = await http.DeleteAsync("api/products/3");
Console.WriteLine(res.IsSuccessStatusCode ? "Deleted" : "Not found");`},
{t:'Swagger',d:'OpenAPI documentation and an interactive UI generated from your controllers.',f:'Package~Swashbuckle~1|Register~AddSwaggerGen~2|Middleware~UseSwagger + UI~4|Browse~/swagger~',c:`
dotnet add package Swashbuckle.AspNetCore
builder.Services.AddEndpointsApiExplorer(); builder.Services.AddSwaggerGen();
var app = builder.Build();
if (app.Environment.IsDevelopment()) { app.UseSwagger(); app.UseSwaggerUI(); }`}]}]},
{id:'project',name:'Project setup',groups:[{g:'Project setup',items:[
{t:'Layered architecture overview',d:'Separate concerns into API, application, domain and infrastructure layers; dependencies point inward.',f:'API~Controllers, HTTP~1|Application~Services, use cases~2|Domain~Entities, rules~3|Infrastructure~EF Core, external calls~4|Database~SQL Server~',s:'0~Controller receives POST /orders~1|1~OrderService validates and coordinates~2|2~Order entity applies business rules~3|3~Repository saves with EF Core~4|4~Row written~~id=101|0~Controller returns 201~1~~201 Created',c:`
Shop.Api            -> controllers, Program.cs
Shop.Application    -> IOrderService, DTOs, validation
Shop.Domain         -> Order, Customer (no dependencies)
Shop.Infrastructure -> AppDbContext, OrderRepository
// Api -> Application -> Domain <- Infrastructure`},
{t:'Practicals',d:'Build a small layered solution end to end with the CLI.',f:'Solution~dotnet new sln~1|Projects~classlib and webapi~2-5|References~Wire layers~6-8|Run~dotnet run~9',c:`
dotnet new sln -n Shop
dotnet new webapi -n Shop.Api
dotnet new classlib -n Shop.Application
dotnet new classlib -n Shop.Domain
dotnet new classlib -n Shop.Infrastructure
dotnet add Shop.Api reference Shop.Application Shop.Infrastructure
dotnet add Shop.Application reference Shop.Domain
dotnet add Shop.Infrastructure reference Shop.Application
dotnet run --project Shop.Api`}]}]},
{id:'hangfire',name:'Hangfire',groups:[{g:'Background jobs',items:[
{t:'Hangfire',d:'Persistent background jobs in .NET: fire-and-forget, delayed and recurring, stored in a database.',f:'Enqueue~App creates a job~4|Storage~Saved in SQL~1|Server~Worker polls storage~2|Execute~Job runs, retries on failure~|Dashboard~See state at /hangfire~3',s:'0~Enqueue SendEmail~4|1~Job row stored, state Enqueued~1~state=Enqueued|2~Worker picks it up~2~state=Processing|3~SMTP fails, automatic retry~~state=Scheduled (retry 1)|3~Second try succeeds~~state=Succeeded|4~Visible on dashboard~3',c:`
builder.Services.AddHangfire(c => c.UseSqlServerStorage(cs));
builder.Services.AddHangfireServer();
app.UseHangfireDashboard("/hangfire");
BackgroundJob.Enqueue(() => mailer.SendEmail("a@b.com"));
BackgroundJob.Schedule(() => Cleanup(), TimeSpan.FromHours(1));
RecurringJob.AddOrUpdate("report", () => DailyReport(), Cron.Daily);`}]}]},
{id:'identity',name:'Identity',groups:[{g:'Identity management',items:[
{t:'Basic Concepts of Authentication, Authorization',d:'Authentication proves who you are; authorization decides what you may do.',f:'Credentials~User logs in~|AuthN~Verify, issue token~|Request~Token sent~|AuthZ~Check role or policy~5|Access~Allow or 403~6',s:'0~User submits username and password~|1~Server verifies and issues a JWT~~token=eyJ...|2~Next request carries Bearer token~|1~Token validated: user is Asha~2~user=Asha,role=User|3~Endpoint needs Admin~5|4~Not Admin: 403 Forbidden~6~~403',c:`
builder.Services.AddAuthentication("Bearer").AddJwtBearer();
builder.Services.AddAuthorization();
app.UseAuthentication(); app.UseAuthorization();

[Authorize(Roles = "Admin")]
[HttpDelete("{id}")] public IActionResult Delete(int id) => NoContent();`},
{t:'Oauth 2.0, Keycloak',d:'OAuth 2.0 delegates login to an identity server like Keycloak, which issues tokens your API validates.',f:'App~Redirect to Keycloak~|Keycloak~User logs in~|Code~Auth code returned~|Token~Exchange for access token~|API~Validate JWT~1-4',s:'0~User clicks Login, redirected to Keycloak~|1~Enters credentials on Keycloak~|2~Redirect back with an authorization code~~code=abc123|3~App exchanges code for tokens~~access_token=eyJ...|4~API validates signature and audience~1-4~~200 OK',c:`
builder.Services.AddAuthentication("Bearer").AddJwtBearer(o => {
    o.Authority = "https://keycloak.local/realms/shop";
    o.Audience = "shop-api";
});`}]}]}
];
