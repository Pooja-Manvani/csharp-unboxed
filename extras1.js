/* Extra examples (e), business/tech usage (u) and deep-dive theory (x) per concept title.
   e: [title, practice note, code]   x: {NodeName: {p:[paragraphs], g:'A>B>C' diagram}} */
window.MODS=Object.assign(window.MODS||{},{
csharp:'The language itself: types, memory, flow control and methods. Everything later is built on this.',
advanced:'Errors, delegates and events, collections, files and async code: what real applications need every day.',
oops:'Model a business domain with classes, inheritance, interfaces and polymorphism.',
aspnet:'The web framework: hosting, configuration, the middleware pipeline and dependency injection.',
webapi:'Build REST endpoints, bind parameters, return the right status codes and call APIs from C#.',
project:'Structure a real solution into layers that stay testable and easy to change.',
hangfire:'Run work in the background: emails, reports and cleanups that should not block a request.',
identity:'Prove who users are and decide what they may do, with JWT, OAuth 2.0 and Keycloak.'
});
window.EX=Object.assign(window.EX||{},{
'Setup Console Application':{u:['Quick internal tools: a CSV importer for the finance team or a nightly data-fix script.','Prototypes, CLI utilities, and worker services that later become hosted background jobs.'],
e:[['Read config in a console tool','Real tools read settings from appsettings.json instead of hard-coding values.',`
// dotnet add package Microsoft.Extensions.Configuration.Json
using Microsoft.Extensions.Configuration;

var config = new ConfigurationBuilder()
    .AddJsonFile("appsettings.json")
    .Build();
string apiUrl = config["ApiUrl"];
Console.WriteLine($"Calling {apiUrl}");`]],
x:{'Build':{p:['Roslyn compiles C# into Intermediate Language (IL), stored in a .dll with metadata about every type. IL is CPU-independent, which is why the same build runs on Windows, Linux and macOS.','At run time the CLR\'s JIT compiler turns IL into native machine code, one method at a time, the first time each method is called.'],g:'C# source>Roslyn compiler>IL in .dll>CLR + JIT>Machine code'}}},
'Basic Structure of C# Program':{u:['Every service your company ships (billing, orders, HR) starts from this structure.','Knowing namespaces and entry points helps you navigate large solutions and read stack traces.'],
e:[['Async Main with exit codes','Return an exit code so CI pipelines and schedulers know whether the job failed.',`
namespace Billing.Jobs;

class Program
{
    static async Task<int> Main(string[] args)
    {
        try { await GenerateInvoices(); return 0; }
        catch (Exception ex) { Console.Error.WriteLine(ex.Message); return 1; }
    }
    static Task GenerateInvoices() => Task.Delay(100);
}`]]},
'Data Types':{u:['Use decimal for money (prices, invoices, salaries) so 0.1 + 0.2 is exactly 0.3.','Choosing the right type saves memory in large collections and avoids overflow and rounding bugs.'],
e:[['Money done right','double has rounding errors; decimal is exact for base-10 values like currency.',`
double d = 0.1 + 0.2;
decimal m = 0.1m + 0.2m;
Console.WriteLine(d == 0.3);   // False
Console.WriteLine(m == 0.3m);  // True

decimal price = 499.99m;
decimal gst = price * 0.18m;
Console.WriteLine(Math.Round(price + gst, 2));`],['DateTime, Guid and enums','Real entities mix many types: ids, dates and fixed sets of states.',`
enum OrderStatus { Pending, Paid, Shipped }

var order = new {
    Id = Guid.NewGuid(),
    PlacedAt = DateTime.UtcNow,
    Status = OrderStatus.Pending,
    Total = 1299.00m
};
Console.WriteLine($"{order.Id} {order.Status}");`]],
x:{'Value types':{p:['A value type variable contains the data itself. Assigning it copies the whole value, so two variables never affect each other.','Value types are stored inline: on the stack for locals, or inside the object that contains them. They are allocated and freed without the garbage collector.'],g:'int a = 5>copy>int b = 5>b = 9>a still 5'},'Reference types':{p:['A reference type variable holds an address. The object lives on the managed heap and the garbage collector frees it.','Assigning copies only the address, so two variables can point at the same object and see each other\'s changes.'],g:'var a = new Cust()>copy address>b points to same>b.Name = X>a.Name is X'}}},
'Literals':{u:['Readable constants like 1_000_000 make limits and thresholds in business rules obvious at a glance.','Raw and verbatim strings keep SQL, JSON and file paths readable in code.'],
e:[['Raw string literals for JSON and SQL','C# 11 raw strings (triple quotes) need no escaping.',`
string sql = """
    SELECT Id, Name
    FROM Customers
    WHERE City = @city
    """;
string json = """{ "name": "Asha", "age": 30 }""";
const int MaxUploadBytes = 10_000_000;`]]},
'Type Casting':{u:['Converting form input (always text) into numbers and dates for orders, quantities and amounts.','Parsing API payloads and config values safely without crashing on bad data.'],
e:[['Safe parsing of user input','Never trust input: TryParse plus a culture avoids crashes and locale bugs.',`
using System.Globalization;

string qtyText = "12", priceText = "1,299.50";
if (!int.TryParse(qtyText, out int qty) ||
    !decimal.TryParse(priceText, NumberStyles.Number, CultureInfo.InvariantCulture, out decimal price))
{
    Console.WriteLine("Invalid input");
    return;
}
Console.WriteLine(qty * price);`],['Pattern matching instead of casts','is and as avoid InvalidCastException.',`
object payload = 42;
if (payload is int n)
    Console.WriteLine($"Number {n}");

object o = "text";
string? s = o as string;   // null if not a string`]]},
'Variables':{u:['Clear variable names (invoiceTotal, not x) make business logic reviewable by others.','Keeping scope small reduces bugs and helps the compiler and GC.'],
e:[['Scope and naming in real code','Declare variables close to where they are used, with intention-revealing names.',`
decimal CalculateCartTotal(List<decimal> prices, bool isPrime)
{
    decimal subtotal = prices.Sum();
    decimal deliveryFee = isPrime ? 0m : 40m;
    decimal total = subtotal + deliveryFee;
    return total;
}`]]},
'Operators':{u:['Discount, tax and eligibility rules are all built from arithmetic and logical operators.','Null operators (?., ??) prevent NullReferenceException when data is missing.'],
e:[['Business rules with operators','Combine conditions to express eligibility clearly.',`
int age = 26; decimal income = 650000m; bool hasDefault = false;
bool eligible = age >= 21 && income >= 500000m && !hasDefault;

decimal discount = eligible ? 0.1m : 0m;
string city = customer?.Address?.City ?? "Unknown";
int retries = 0;
retries++;`]]},
'Control Flow Statements (If-Else, Switch)':{u:['Pricing tiers, shipping rules, approval workflows and order-status transitions.','Switch expressions map enums or status codes to behaviour cleanly.'],
e:[['Switch expression for shipping cost','Modern switch expressions are shorter and the compiler checks coverage.',`
enum Zone { Local, National, International }

decimal ShippingCost(Zone zone, decimal weightKg) => zone switch
{
    Zone.Local => 40,
    Zone.National when weightKg <= 2 => 80,
    Zone.National => 150,
    Zone.International => 900,
    _ => throw new ArgumentOutOfRangeException(nameof(zone))
};`],['Guard clauses','Exit early on invalid cases to avoid deep nesting.',`
string Approve(decimal amount, bool isManager)
{
    if (amount <= 0) return "Invalid";
    if (amount > 100000 && !isManager) return "Needs manager";
    return "Approved";
}`]]},
'Loops (While, Do While, For)':{u:['Processing every order in a batch, retrying a payment call, generating monthly EMI schedules.','Pagination loops over API pages; while loops for polling a job status.'],
e:[['EMI schedule with for','A loan schedule is a classic for loop over months.',`
decimal principal = 100000m, rate = 0.01m; int months = 3;
decimal emi = 34002m;
for (int m = 1; m <= months; m++)
{
    decimal interest = Math.Round(principal * rate, 2);
    principal -= emi - interest;
    Console.WriteLine($"Month {m}: interest {interest}, left {principal}");
}`],['Retry with do-while','A do-while fits "try at least once, retry on failure".',`
int attempt = 0; bool ok;
do
{
    attempt++;
    ok = TryCallPaymentGateway();
    if (!ok) Thread.Sleep(500 * attempt);
} while (!ok && attempt < 3);
Console.WriteLine(ok ? "Paid" : "Failed after 3 tries");`]],
x:{'Check':{p:['A for loop is a while loop with the setup and update written in the header. The condition is checked before every pass, including the first, so the body may run zero times.','do-while checks after the body, so it always runs at least once. foreach uses an enumerator: MoveNext() plays the role of the check.'],g:'Init>Check true?>Body>Update>Check again'}}},
'Statement (Break, Continue, Goto)':{u:['Stop scanning once a matching record is found; skip invalid rows in an import.','continue keeps validation loops flat; goto is almost never used in modern code.'],
e:[['Skip bad rows, stop on limit','continue skips a row, break stops the whole import.',`
var rows = File.ReadLines("orders.csv");
int imported = 0;
foreach (var row in rows)
{
    if (string.IsNullOrWhiteSpace(row)) continue;
    if (imported >= 1000) break;
    Save(row);
    imported++;
}`]]},
'Functions':{u:['Each business rule (calculate tax, validate PAN, compute bonus) lives in its own small, testable function.','Functions remove duplication and make unit testing possible.'],
e:[['Small, testable functions','One job per function; names read like the business rule.',`
static decimal Gst(decimal amount) => Math.Round(amount * 0.18m, 2);
static bool IsValidPan(string pan) => System.Text.RegularExpressions.Regex.IsMatch(pan, "^[A-Z]{5}[0-9]{4}[A-Z]$");

Console.WriteLine(Gst(1000));
Console.WriteLine(IsValidPan("ABCDE1234F"));`]],
x:{'Stack frame':{p:['Each call pushes a frame onto the thread\'s call stack with the parameters, locals and return address. When the method returns, the frame is popped and its locals are gone.','Very deep recursion runs out of stack space and causes StackOverflowException, which cannot be caught.'],g:'Main frame>Add frame pushed>return value>Add frame popped>back in Main'}}},
'User Defined Functions':{u:['Reusable helpers such as FormatCurrency or SendOtp shared across modules.','Optional and named parameters keep APIs flexible without many overloads.'],
e:[['Local functions and tuples','Return several values with a tuple; keep helpers private with local functions.',`
(decimal min, decimal max, decimal avg) Stats(List<decimal> sales)
{
    return (sales.Min(), sales.Max(), Average());
    decimal Average() => sales.Sum() / sales.Count;
}
var (min, max, avg) = Stats(new() { 120m, 340m, 90m });
Console.WriteLine($"{min} {max} {avg:F2}");`]]},
'Call by Value and Call by Reference':{u:['TryParse-style methods use out to return success and a value together.','ref avoids copying large structs in performance-critical code.'],
e:[['Reference types passed by value','Passing an object copies the reference: you can change its fields, not swap the object.',`
void Rename(Customer c) { c.Name = "Changed"; c = new Customer { Name = "New" }; }

var cust = new Customer { Name = "Asha" };
Rename(cust);
Console.WriteLine(cust.Name); // Changed, not New

class Customer { public string Name = ""; }`]],
x:{'By ref':{p:['ref passes the address of the caller\'s variable. Writing to the parameter writes to the caller\'s variable directly.','out is like ref, but the method must assign it before returning and the caller need not initialise it. in passes by reference read-only, useful for large structs.'],g:'x in Main>ref passes address>n is alias>n = 99>x is 99'}}},
'User Input and Output':{u:['Admin console tools that ask an operator for a date range before running a report.','Writing structured output that other tools or log collectors can read.'],
e:[['Validate input in a loop','Keep asking until the input is valid.',`
int quantity;
while (true)
{
    Console.Write("Quantity (1-10): ");
    if (int.TryParse(Console.ReadLine(), out quantity) && quantity is >= 1 and <= 10) break;
    Console.WriteLine("Please enter a number from 1 to 10.");
}
Console.WriteLine($"Ordering {quantity} items");`]]},
'Command Line Arguments':{u:['Scheduled jobs like ReportJob --month 2026-11 --email finance@corp.com.','Deploy scripts and CI steps pass environment names and flags to tools.'],
e:[['Simple flag parsing','Real tools accept named flags; System.CommandLine handles larger cases.',`
// dotnet run -- --env prod --dry-run
string env = "dev"; bool dryRun = false;
for (int i = 0; i < args.Length; i++)
{
    if (args[i] == "--env") env = args[++i];
    else if (args[i] == "--dry-run") dryRun = true;
}
Console.WriteLine($"Env={env} DryRun={dryRun}");`]]},
'String':{u:['Generating invoice numbers, emails, SMS templates and report text.','StringBuilder for large exports; string.Join and interpolation for clean formatting.'],
e:[['Formatting business text','Format numbers, dates and padding for receipts.',`
decimal amount = 1234.5m;
DateTime date = new(2026, 12, 17);
string invoiceNo = $"INV-{date:yyyyMMdd}-{42:D5}";
string line = $"{"Total",-10}{amount,12:N2}";
Console.WriteLine(invoiceNo);   // INV-20261217-00042
Console.WriteLine(line);
Console.WriteLine(string.Equals("abc", "ABC", StringComparison.OrdinalIgnoreCase));`],['Build a CSV with StringBuilder','Avoids creating thousands of temporary strings.',`
var sb = new StringBuilder("Id,Name,Total");
sb.AppendLine();
foreach (var o in orders)
    sb.AppendLine($"{o.Id},{o.Name},{o.Total}");
File.WriteAllText("orders.csv", sb.ToString());`]],
x:{'Modify':{p:['Strings are immutable: no method changes a string in place. s += "x" allocates a new string and copies both parts into it, then the old one becomes garbage.','In a loop this costs O(n squared) copying. StringBuilder keeps a growable buffer and only creates one final string.'],g:'s = "Hi">s += " there">new string allocated>old "Hi" becomes garbage'}}},
'Static Keyword':{u:['App-wide counters, cached lookup tables like a country list, or helper methods like TaxCalculator.Gst().','Static members need no object, but shared mutable static state is risky in web apps with many threads.'],
e:[['Static cache of lookup data','Load once, share everywhere. Read-only static data is safe across threads.',`
static class Countries
{
    public static readonly IReadOnlyDictionary<string, string> ByCode =
        new Dictionary<string, string> { ["IN"] = "India", ["US"] = "United States" };
}
Console.WriteLine(Countries.ByCode["IN"]);`]]},
'Static vs Non-Static Members':{u:['Each Customer object has its own Name (instance) while the TaxRate applies to all (static).','Helpers are static; anything holding per-request or per-user data is instance-based.'],
e:[['Factory method on the type','A static method that creates and validates instances.',`
class Customer
{
    public string Email { get; }
    private Customer(string email) => Email = email;
    public static Customer Create(string email) =>
        email.Contains('@') ? new Customer(email) : throw new ArgumentException("Bad email");
}
var c = Customer.Create("asha@corp.com");`]]},
'Const and Read-Only':{u:['const for fixed values like MaxLoginAttempts; readonly for values set at startup such as a connection string.','readonly fields make injected dependencies safe from accidental reassignment.'],
e:[['readonly dependencies in a service','Typical in ASP.NET Core: injected services are stored in readonly fields.',`
public class OrderService
{
    private const int MaxItems = 50;
    private readonly IOrderRepository _repo;
    public OrderService(IOrderRepository repo) => _repo = repo;

    public void Place(Order o)
    {
        if (o.Items.Count > MaxItems) throw new InvalidOperationException("Too many items");
        _repo.Save(o);
    }
}`]]},
'Properties':{u:['Entities like Product.Price validate values (no negative prices) at the point of assignment.','DTOs and EF Core models are built from auto-properties; init-only setters make them immutable.'],
e:[['Computed and init-only properties','Expose derived values; lock objects after creation.',`
public class OrderLine
{
    public required string Sku { get; init; }
    public int Qty { get; init; }
    public decimal UnitPrice { get; init; }
    public decimal Total => Qty * UnitPrice;
}
var line = new OrderLine { Sku = "PEN-01", Qty = 3, UnitPrice = 10m };
Console.WriteLine(line.Total);`]]},
'Checked and Unchecked Keywords':{u:['Financial totals or stock counts must never silently wrap to negative numbers.','Hashing code deliberately relies on unchecked wrap-around for speed.'],
e:[['Guard a running total','checked turns silent corruption into a visible error.',`
int totalUnits = 0;
foreach (int units in warehouseCounts)
{
    totalUnits = checked(totalUnits + units);
}
// hash code combining: wrap-around is intended
int hash = unchecked(17 * 31 + name.GetHashCode());`]]},
'Stack and Heap Memory':{u:['Understanding memory explains why a shared object changed in two places, a common production bug.','Reducing heap allocations in hot paths (APIs with heavy traffic) cuts GC pauses and latency.'],
e:[['struct vs class behaviour','A struct is copied; a class is shared through its reference.',`
struct PointS { public int X; }
class PointC { public int X; }

var s1 = new PointS(); var s2 = s1; s2.X = 5;
var c1 = new PointC(); var c2 = c1; c2.X = 5;
Console.WriteLine(s1.X); // 0, copied
Console.WriteLine(c1.X); // 5, shared`]],
x:{'Stack':{p:['Each thread has its own stack, usually 1 MB. It holds method frames: parameters, local value types and references. Allocation is just moving a pointer, so it is extremely fast, and memory is freed automatically when a method returns.','The stack is last-in, first-out: the method called last finishes first.'],g:'Main frame>Calc frame>Add frame (top)>return pops Add>back to Calc'},'Heap':{p:['The managed heap holds every object created with new, plus strings and arrays. Many threads can reference the same object.','Objects are not freed when a method ends. They stay until nothing references them; then the garbage collector reclaims and compacts the memory.'],g:'new Order()>allocated on heap>reference stored on stack>no references left>GC frees it'},'GC':{p:['The GC traces from roots (stack references, static fields, CPU registers) and marks every object it can reach. Anything unmarked is garbage.','It is generational: most objects die young, so Gen 0 is collected often and cheaply, and long-lived objects move to Gen 1 and Gen 2.'],g:'Roots>Mark reachable>Sweep unreachable>Compact>Promote survivors'}}},
'Boxing and Unboxing':{u:['Legacy code using ArrayList or object parameters boxes every number, which slows down large reports.','Generics (List<int>) and avoiding object in hot paths remove hidden allocations.'],
e:[['Hidden boxing and the fix','Non-generic collections and object parameters box value types.',`
var old = new System.Collections.ArrayList();
for (int i = 0; i < 1000; i++) old.Add(i);    // 1000 boxes on the heap

var modern = new List<int>();
for (int i = 0; i < 1000; i++) modern.Add(i); // no boxing

string s = $"{42}";  // interpolation handlers avoid boxing in .NET 6+`]],
x:{'Box':{p:['Boxing allocates a new object on the heap, copies the value into it, and returns a reference. The original and the box are independent afterwards.','Unboxing checks the box holds exactly that type (otherwise InvalidCastException) and copies the value back out.'],g:'int on stack>allocate box on heap>copy value in>object ref points to box'}}},

'Exception Handling':{u:['A failed payment should show a friendly message and log details, not crash the checkout.','Global exception handling in APIs turns errors into consistent ProblemDetails responses.'],
e:[['Global handler in an API','Handle errors in one place instead of try/catch everywhere.',`
app.UseExceptionHandler(err => err.Run(async ctx =>
{
    var ex = ctx.Features.Get<IExceptionHandlerFeature>()?.Error;
    logger.LogError(ex, "Unhandled error");
    ctx.Response.StatusCode = 500;
    await ctx.Response.WriteAsJsonAsync(new { error = "Something went wrong" });
}));`],['Custom domain exception','Business errors get their own type so callers can react to them.',`
public class InsufficientBalanceException(decimal needed)
    : Exception($"Need {needed} more") { }

try { wallet.Withdraw(5000); }
catch (InsufficientBalanceException ex) { Console.WriteLine(ex.Message); }`]],
x:{'Throw':{p:['When an exception is thrown, the runtime stops the current method and searches up the call stack for the nearest catch block whose type matches. Each frame it leaves runs its finally blocks first.','If no catch is found, the process crashes (or ASP.NET Core returns 500). Throwing is expensive because a stack trace is captured.'],g:'throw in Repo>no catch, unwind>Service: no catch>Controller: catch matches>handle'}}},
'Multiple Catch Blocks':{u:['A network timeout can be retried, a validation error shown to the user, anything else logged as a bug.','Exception filters (when) catch only the cases you can actually handle.'],
e:[['Exception filters with when','Catch only specific HTTP failures.',`
try
{
    var res = await http.GetAsync("api/rates");
    res.EnsureSuccessStatusCode();
}
catch (HttpRequestException ex) when (ex.StatusCode == HttpStatusCode.NotFound)
{ Console.WriteLine("Rates not found"); }
catch (TaskCanceledException) { Console.WriteLine("Timed out, retrying"); }
catch (Exception ex) { logger.LogError(ex, "Unexpected"); throw; }`]]},
'Finally Block':{u:['Always release DB connections, file locks or a "processing" flag even if a job fails.','using statements are the everyday form of finally for IDisposable resources.'],
e:[['Reset state no matter what','A busy flag must be cleared even when the work throws.',`
isSyncRunning = true;
try
{
    await SyncInventoryAsync();
}
finally
{
    isSyncRunning = false;
    logger.LogInformation("Sync finished");
}`]]},
'Inner Exception':{u:['Show "Could not place order" to the user while logs keep the root cause: a SQL timeout.','Layered apps wrap infrastructure errors into domain errors without losing details.'],
e:[['Walk the exception chain','Log every level to find the real cause.',`
static void LogChain(Exception ex)
{
    int level = 0;
    for (var e = ex; e != null; e = e.InnerException)
        Console.WriteLine($"{new string(' ', level++ * 2)}{e.GetType().Name}: {e.Message}");
}
// also: ex.GetBaseException() returns the innermost one`]]},
'Exception Handling Abuse':{u:['Exception-heavy code under load slows APIs dramatically and hides real failures.','Use the Result pattern or TryX methods for expected outcomes like "user not found".'],
e:[['Result pattern for expected failures','Expected outcomes are values, not exceptions.',`
public record Result<T>(bool Ok, T? Value, string? Error)
{
    public static Result<T> Success(T v) => new(true, v, null);
    public static Result<T> Fail(string e) => new(false, default, e);
}
Result<User> FindUser(string email) =>
    users.TryGetValue(email, out var u) ? Result<User>.Success(u) : Result<User>.Fail("Not found");`]]},
'Course Structure of Events, Delegates and Lambda Expression':{u:['Button clicks, order-placed notifications and LINQ queries all use these three ideas.','ASP.NET Core middleware and minimal APIs are built on delegates and lambdas.'],
e:[['All three in one feature','A delegate type, a lambda handler and an event.',`
public class Cart
{
    public event Action<decimal>? TotalChanged;
    private decimal _total;
    public void Add(decimal price) { _total += price; TotalChanged?.Invoke(_total); }
}
var cart = new Cart();
cart.TotalChanged += t => Console.WriteLine($"Total now {t}");
cart.Add(250);`]]},
'Roles of Events, Delegates and Event Handler':{u:['When an order is placed: email, inventory and analytics each react without the Order class knowing them.','Loose coupling: add a new subscriber without changing the publisher.'],
e:[['Custom EventArgs','Pass rich data to handlers using the standard pattern.',`
public class OrderPlacedEventArgs : EventArgs
{
    public int OrderId { get; init; }
    public decimal Total { get; init; }
}
public class OrderService
{
    public event EventHandler<OrderPlacedEventArgs>? OrderPlaced;
    public void Place(int id, decimal total) =>
        OrderPlaced?.Invoke(this, new() { OrderId = id, Total = total });
}`]]},
'Delegates in C#':{u:['Plug different discount strategies into checkout without if/else chains.','Callbacks, LINQ predicates and middleware are all delegates.'],
e:[['Strategy via delegate','Swap pricing rules at run time.',`
Func<decimal, decimal> festive = p => p * 0.8m;
Func<decimal, decimal> member  = p => p - 50;

decimal Checkout(decimal price, Func<decimal, decimal> rule) => rule(price);
Console.WriteLine(Checkout(1000, festive)); // 800
Console.WriteLine(Checkout(1000, member));  // 950`]],
x:{'Instantiate':{p:['A delegate instance is an object that stores a target method and, for instance methods, the target object. Invoking the delegate calls that method.','Delegates are type-safe: the compiler only lets you assign methods whose parameters and return type match.'],g:'Delegate object>Method pointer + target>Invoke()>Method runs'}}},
'Multicast Delegates':{u:['One "order saved" call logs, notifies and updates the cache.','Events use multicast delegates underneath to call every subscriber.'],
e:[['Get results from each target','Invoke only returns the last result; use GetInvocationList for all.',`
Func<int, bool> checks = n => n > 0;
checks += n => n % 2 == 0;
checks += n => n < 100;
foreach (Func<int, bool> check in checks.GetInvocationList())
    Console.WriteLine(check(42));`]]},
'Delegates Real-Time Example':{u:['HR systems promote by different rules (experience, rating) without rewriting the loop.','Generic filtering services accept rules as delegates.'],
e:[['Filter products by rule','The same filter method works for any condition.',`
List<Product> Filter(List<Product> items, Predicate<Product> rule) => items.FindAll(rule);

var cheap   = Filter(products, p => p.Price < 500);
var inStock = Filter(products, p => p.Stock > 0);
record Product(string Name, decimal Price, int Stock);`]]},
'Generic Delegates':{u:['Services take Func<T> factories or Action<T> callbacks instead of custom delegate types.','Retry helpers, caching wrappers and LINQ all use Func and Action.'],
e:[['Reusable retry helper','Func<Task<T>> lets one helper retry any async call.',`
async Task<T> Retry<T>(Func<Task<T>> action, int times = 3)
{
    for (int i = 1; ; i++)
    {
        try { return await action(); }
        catch when (i < times) { await Task.Delay(200 * i); }
    }
}
var rates = await Retry(() => http.GetStringAsync("api/rates"));`]]},
'Anonymous Method':{u:['Old WinForms and legacy code use them for one-off event handlers.','Today lambdas replace them; knowing them helps you read older code.'],
e:[['Legacy event handler','Older code style you will still see in maintenance work.',`
button.Click += delegate (object? s, EventArgs e)
{
    MessageBox.Show("Saved");
};
// modern equivalent
button.Click += (s, e) => MessageBox.Show("Saved");`]]},
'Lambda Expressions':{u:['Reports: "top 5 customers by revenue this month" is one LINQ chain of lambdas.','Minimal APIs, EF Core queries and sorting all take lambdas.'],
e:[['Business report with LINQ','Group, total and sort in a few lines.',`
var top = orders
    .Where(o => o.Date.Month == 12)
    .GroupBy(o => o.Customer)
    .Select(g => new { Customer = g.Key, Revenue = g.Sum(o => o.Total) })
    .OrderByDescending(x => x.Revenue)
    .Take(5);
foreach (var t in top) Console.WriteLine($"{t.Customer}: {t.Revenue}");`]],
x:{'Where':{p:['LINQ on collections is lazy: Where and Select build a pipeline but run nothing until you enumerate (foreach, ToList, Count).','On EF Core, lambdas become expression trees that are translated into SQL, so the filtering runs in the database.'],g:'Source>Where (lazy)>Select (lazy)>ToList runs pipeline>Result'}}},
'Events in C# with Examples':{u:['IoT alerts: a sensor raises TooHot and the fan, alarm and dashboard react.','UI frameworks and domain events in DDD.'],
e:[['Stock alert','Notify when stock falls below a threshold.',`
class Inventory
{
    public event Action<string, int>? LowStock;
    private readonly Dictionary<string, int> _stock = new();
    public void Remove(string sku, int qty)
    {
        _stock[sku] = _stock.GetValueOrDefault(sku, 10) - qty;
        if (_stock[sku] < 5) LowStock?.Invoke(sku, _stock[sku]);
    }
}
var inv = new Inventory();
inv.LowStock += (sku, left) => Console.WriteLine($"Reorder {sku}, {left} left");
inv.Remove("PEN", 7);`]]},
'Collections in C#':{u:['Dictionary for fast product lookup by SKU; Queue for print or order processing; HashSet for unique coupon codes.','Choosing the right collection turns slow O(n) searches into O(1) lookups.'],
e:[['Fast lookup with Dictionary','Index a list once, then look up in constant time.',`
var products = new List<Product> { new("PEN", 10), new("BOOK", 250) };
var bySku = products.ToDictionary(p => p.Sku);

if (bySku.TryGetValue("BOOK", out var book))
    Console.WriteLine(book.Price);
record Product(string Sku, decimal Price);`],['Order queue','Process orders first come, first served.',`
var pending = new Queue<int>(new[] { 101, 102, 103 });
while (pending.TryDequeue(out int orderId))
    Console.WriteLine($"Packing order {orderId}");`]],
x:{'List':{p:['List<T> wraps an array. Adding when full allocates a bigger array (double size) and copies items. Index access is O(1); searching with Contains is O(n).','Dictionary and HashSet use hashing: they compute a bucket from GetHashCode, so lookups are O(1) on average.'],g:'Key>GetHashCode>Bucket>Compare with Equals>Value'}}},
'File Handling Introduction':{u:['Importing bank statements, exporting payroll CSVs, storing uploaded documents.','Logs, config files and data exchange with legacy systems.'],
e:[['Process an uploaded CSV','Read line by line to handle large files without loading all into memory.',`
int total = 0;
foreach (var line in File.ReadLines("upload.csv").Skip(1))
{
    var cols = line.Split(',');
    if (cols.Length < 3) continue;
    total += int.Parse(cols[2]);
}
Console.WriteLine($"Units: {total}");`]]},
'FileStream Class':{u:['Streaming large files like videos or backups without loading them fully into RAM.','Low-level control over buffering, sharing and async I/O.'],
e:[['Copy a large file in chunks','A buffer keeps memory flat for any file size.',`
await using var src = new FileStream("backup.zip", FileMode.Open, FileAccess.Read, FileShare.Read, 81920, useAsync: true);
await using var dst = new FileStream("copy.zip", FileMode.Create);
var buffer = new byte[81920]; int read;
while ((read = await src.ReadAsync(buffer)) > 0)
    await dst.WriteAsync(buffer.AsMemory(0, read));`]]},
'StreamReader and StreamWriter':{u:['Writing daily log files and reading large text exports line by line.','Encoding control for files from other systems.'],
e:[['Append to a daily log','append: true adds to the end of the file.',`
string file = $"log-{DateTime.Today:yyyy-MM-dd}.txt";
await using var w = new StreamWriter(file, append: true);
await w.WriteLineAsync($"{DateTime.Now:HH:mm:ss} Order 42 shipped");`]]},
'File Class':{u:['Quick reads and writes of small files: templates, JSON config, export snapshots.','Archiving: move processed files to a done folder.'],
e:[['Archive processed files','Move a file after processing so it is not imported twice.',`
foreach (var path in Directory.GetFiles("inbox", "*.csv"))
{
    Import(path);
    File.Move(path, Path.Combine("processed", Path.GetFileName(path)), overwrite: true);
}`]]},
'TextWriter and TextReader':{u:['Report code that writes to a file in production and to the console or memory in tests.','Dependency on an abstraction instead of a concrete file.'],
e:[['Test a report writer','Pass a StringWriter in unit tests and assert the text.',`
static void WriteReport(TextWriter w, IEnumerable<string> lines)
{
    foreach (var l in lines) w.WriteLine(l);
}
var sw = new StringWriter();
WriteReport(sw, new[] { "A", "B" });
Console.WriteLine(sw.ToString() == "A" + Environment.NewLine + "B" + Environment.NewLine);`]]},
'BinaryWriter and BinaryReader':{u:['Compact save files, device data formats and custom cache files.','Reading binary protocols from hardware or older systems.'],
e:[['Save and load a settings record','Write a version number first so the format can change later.',`
using (var w = new BinaryWriter(File.Create("settings.bin")))
{ w.Write(1); w.Write("dark"); w.Write(true); }
using var r = new BinaryReader(File.OpenRead("settings.bin"));
int version = r.ReadInt32();
string theme = r.ReadString(); bool notify = r.ReadBoolean();`]]},
'StringWriter and StringReader':{u:['Build email bodies or CSV text in memory before sending.','Parse multi-line text input as if it were a file.'],
e:[['Parse pasted text line by line','StringReader treats a string like a file.',`
string pasted = "PEN,10" + Environment.NewLine + "BOOK,250";
using var reader = new StringReader(pasted);
string? line;
while ((line = reader.ReadLine()) != null)
    Console.WriteLine(line.Split(',')[0]);`]]},
'FileInfo Class':{u:['Reject uploads over 5 MB or with the wrong extension.','Clean-up jobs that delete files older than 30 days.'],
e:[['Validate an upload','Check size and extension before accepting a file.',`
var fi = new FileInfo(uploadPath);
string[] allowed = { ".pdf", ".jpg", ".png" };
if (fi.Length > 5 * 1024 * 1024 || !allowed.Contains(fi.Extension.ToLower()))
    Console.WriteLine("Rejected");
else
    Console.WriteLine($"Accepted {fi.Name}");`]]},
'DirectoryInfo Class':{u:['Organise documents per customer folder; scan an inbox folder for new files.','Housekeeping jobs that remove old logs.'],
e:[['Delete logs older than 30 days','A typical housekeeping job.',`
var logs = new DirectoryInfo("logs");
foreach (var f in logs.EnumerateFiles("*.txt"))
{
    if (f.LastWriteTimeUtc < DateTime.UtcNow.AddDays(-30))
        f.Delete();
}`]]},
'Introduction to Concurrency':{u:['An API that waits on a DB or payment gateway can serve far more users when it uses async.','Batch jobs finish faster by processing independent work in parallel.'],
e:[['Parallel processing of images','CPU-bound work across cores with a limit.',`
var files = Directory.GetFiles("photos", "*.jpg");
Parallel.ForEach(files, new ParallelOptions { MaxDegreeOfParallelism = 4 }, f =>
{
    CreateThumbnail(f);
});`]],
x:{'Async':{p:['Concurrency is dealing with many things at once; parallelism is doing many things at the same instant on different cores.','I/O-bound work (DB, HTTP, files) should be async: the thread is returned to the pool while waiting. CPU-bound work (image resize, calculations) benefits from parallelism.'],g:'I/O bound>use async/await>CPU bound>use Parallel or Task.Run'}}},
'Async and Await in C#':{u:['Checkout calls payment, inventory and email services without blocking server threads.','Every modern ASP.NET Core action that touches a DB or HTTP should be async.'],
e:[['Async controller action','EF Core async methods free the thread while SQL runs.',`
[HttpGet("{id}")]
public async Task<IActionResult> Get(int id, CancellationToken ct)
{
    var order = await _db.Orders.FindAsync(new object[] { id }, ct);
    return order is null ? NotFound() : Ok(order);
}`],['Cancellation and timeouts','Stop waiting when the user leaves or a deadline passes.',`
using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(5));
try
{
    var json = await http.GetStringAsync("api/slow", cts.Token);
}
catch (OperationCanceledException) { Console.WriteLine("Took too long"); }`]],
x:{'await':{p:['The compiler rewrites an async method into a state machine. At each await, if the task is not finished, the method saves its state, registers a continuation and returns an incomplete Task to its caller.','No thread waits during the I/O. When the operation completes, the continuation is scheduled on a thread-pool thread (or the captured context in UI apps) and the method resumes after the await.'],g:'Call method>Run until await>Return Task to caller>I/O completes>Resume continuation'},'Continuation':{p:['Code after an await is the continuation. In ASP.NET Core there is no synchronization context, so it may resume on a different thread than it started on.','Avoid .Result and .Wait(): blocking on async code wastes threads and can deadlock in UI or old ASP.NET apps.'],g:'Task completes>Scheduler queues continuation>Pool thread runs it>Method finishes'}}},
'Task in C#':{u:['Offload CPU-heavy report generation without freezing the UI.','Task is the return type of almost every async API in .NET.'],
e:[['Task.Run for CPU work in a UI app','Keep the UI responsive while crunching numbers.',`
private async void ExportButton_Click(object sender, EventArgs e)
{
    status.Text = "Generating...";
    var pdf = await Task.Run(() => BuildPdfReport(data));
    File.WriteAllBytes("report.pdf", pdf);
    status.Text = "Done";
}`]]},
'How to Return a Value from Task in C#':{u:['Fetch a customer\'s credit score or exchange rate and use the result in checkout.','Repository methods return Task<T> for async data access.'],
e:[['Async repository method','Return Task<T> from data access.',`
public async Task<Customer?> GetByEmailAsync(string email) =>
    await _db.Customers.FirstOrDefaultAsync(c => c.Email == email);

var customer = await repo.GetByEmailAsync("asha@corp.com");
Console.WriteLine(customer?.Name ?? "Not found");`]]},
'How to Execute Multiple Tasks in C#':{u:['Load a dashboard\'s sales, orders and stock widgets at the same time: total wait is the slowest call.','Call several partner APIs at once and use whichever answers first.'],
e:[['Dashboard in parallel','Start every call, then await them together.',`
var salesTask  = api.GetSalesAsync();
var ordersTask = api.GetOrdersAsync();
var stockTask  = api.GetStockAsync();
await Task.WhenAll(salesTask, ordersTask, stockTask);
var dashboard = new { Sales = salesTask.Result, Orders = ordersTask.Result, Stock = stockTask.Result };`],['Throttle with SemaphoreSlim','Limit to 5 calls at a time so you do not overload a partner API.',`
var gate = new SemaphoreSlim(5);
var tasks = ids.Select(async id =>
{
    await gate.WaitAsync();
    try { return await api.GetAsync(id); }
    finally { gate.Release(); }
});
var results = await Task.WhenAll(tasks);`]]},
'Chaining Tasks by Using Continuation Tasks':{u:['Order flow: reserve stock, then charge, then send confirmation, each step after the last.','Mostly replaced by sequential await today, which reads more clearly.'],
e:[['Same chain with await','Modern code expresses continuations as sequential awaits.',`
var reservation = await inventory.ReserveAsync(orderId);
var payment     = await payments.ChargeAsync(orderId, reservation.Total);
await email.SendConfirmationAsync(orderId, payment.Reference);`]]},
'ValueTask in C#':{u:['Cache-first lookups (product price, config) that usually return instantly.','High-throughput libraries reduce allocations with ValueTask.'],
e:[['Await once only','A ValueTask must not be awaited twice; convert with AsTask() if needed.',`
ValueTask<int> vt = GetCountAsync();
int count = await vt;   // ok
// await vt;            // wrong: undefined behaviour
Task<int> t = GetCountAsync().AsTask(); // safe to await many times`]]},
'Asynchronous Streams in C#':{u:['Stream thousands of DB rows to an export without loading them all at once.','Process messages from a queue or live feed as they arrive.'],
e:[['Stream rows from EF Core','AsAsyncEnumerable reads rows one by one.',`
await foreach (var order in _db.Orders.Where(o => o.Year == 2026).AsAsyncEnumerable())
{
    await writer.WriteLineAsync($"{order.Id},{order.Total}");
}`]]},
'Partial Class and Partial Methods in C#':{u:['Generated code (EF models, designers, gRPC) stays separate from your hand-written logic.','Large classes split by concern across files.'],
e:[['Extend a generated EF entity','Add logic without touching the generated file.',`
// Generated: Customer.g.cs
public partial class Customer { public string First { get; set; } = ""; public string Last { get; set; } = ""; }

// Yours: Customer.cs
public partial class Customer
{
    public string FullName => $"{First} {Last}";
}`]]},
'Sealed Class and Sealed Methods in C#':{u:['Lock down security-sensitive classes so nobody overrides validation.','Sealed classes allow small JIT optimisations; many teams seal by default.'],
e:[['Seal a security-critical rule','Prevent subclasses from weakening validation.',`
public class PasswordPolicy
{
    public virtual bool IsValid(string p) => p.Length >= 12;
}
public sealed class CorporatePasswordPolicy : PasswordPolicy
{
    public override bool IsValid(string p) => base.IsValid(p) && p.Any(char.IsDigit);
}`]]},
'Extension Methods in C#':{u:['Domain helpers like amount.ToRupees() or date.IsWeekend() read naturally.','ASP.NET Core setup: builder.Services.AddMyModule() keeps Program.cs tidy.'],
e:[['Register services with an extension','Group DI registrations per feature.',`
public static class OrdersModule
{
    public static IServiceCollection AddOrders(this IServiceCollection services)
    {
        services.AddScoped<IOrderRepository, OrderRepository>();
        services.AddScoped<IOrderService, OrderService>();
        return services;
    }
}
// Program.cs
builder.Services.AddOrders();`],['Business-friendly formatting','Small, readable helpers.',`
public static class MoneyExt
{
    public static string ToRupees(this decimal amt) =>
        amt.ToString("C", new System.Globalization.CultureInfo("en-IN"));
}
Console.WriteLine(125000.5m.ToRupees());`]]},
'Static Class in C#':{u:['Stateless helpers: GstCalculator, DateHelper, Guard checks.','Extension methods must live in static classes.'],
e:[['Guard helper','Reusable argument checks.',`
public static class Guard
{
    public static string NotEmpty(string? value, string name) =>
        string.IsNullOrWhiteSpace(value) ? throw new ArgumentException($"{name} is required") : value;
}
string email = Guard.NotEmpty(input, "Email");`]]},
'Variable Reference and Instance of a Class in C#':{u:['Bugs where editing a "copy" of an order changes the original come from shared references.','Cloning or records with "with" create real copies.'],
e:[['Make a real copy with records','with creates a new instance, leaving the original unchanged.',`
public record Order(int Id, decimal Total);

var original = new Order(1, 500);
var discounted = original with { Total = 450 };
Console.WriteLine(original.Total);   // 500
Console.WriteLine(discounted.Total); // 450`]]}
});
