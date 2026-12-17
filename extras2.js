window.EX=Object.assign(window.EX||{},{
'Object Oriented Programming (OOPs) in C#':{u:['Model the business as objects: Customer, Order, Invoice, Payment, each owning its data and rules.','OOP makes large codebases easier to extend, test and split across teams.'],
e:[['E-commerce domain model','The four pillars in a small order system.',`
public abstract class Payment                    // abstraction
{
    public decimal Amount { get; protected set; } // encapsulation
    public abstract string Process();
}
public class UpiPayment : Payment                // inheritance
{
    public UpiPayment(decimal a) => Amount = a;
    public override string Process() => $"UPI {Amount}"; // polymorphism
}
public class CardPayment : Payment
{
    public CardPayment(decimal a) => Amount = a;
    public override string Process() => $"Card {Amount}";
}`]],
x:{'Encapsulation':{p:['Keep data private and expose behaviour. Callers ask an object to do something (account.Withdraw) instead of changing its fields directly, so the object can enforce its rules.'],g:'Caller>Public method>Rule check>Private data'},'Polymorphism':{p:['Code written against a base type works with every derived type. The runtime looks up the actual object\'s method through its virtual method table and calls the right override.'],g:'Payment p>Actual object: UpiPayment>vtable lookup>UpiPayment.Process()'}}},
'Class and Objects in C#':{u:['Each customer, product and order in your system is an object created from a class.','Classes are the building blocks of every service, controller and entity.'],
e:[['Entity with behaviour','Objects hold data and the methods that act on it.',`
public class BankAccount
{
    public string Holder { get; }
    public decimal Balance { get; private set; }
    public BankAccount(string holder) => Holder = holder;
    public void Deposit(decimal amt) => Balance += amt;
}
var a1 = new BankAccount("Asha"); a1.Deposit(1000);
var a2 = new BankAccount("Ravi"); a2.Deposit(200);
Console.WriteLine($"{a1.Holder}: {a1.Balance}, {a2.Holder}: {a2.Balance}");`]]},
'Constructors in C#':{u:['A new Order always starts with a customer, a date and status Pending.','DI frameworks call constructors to inject services.'],
e:[['Primary constructor (C# 12)','Shorter syntax for classes that just store dependencies.',`
public class InvoiceService(IInvoiceRepo repo, ILogger<InvoiceService> log)
{
    public void Create(Invoice inv)
    {
        repo.Add(inv);
        log.LogInformation("Invoice {No} created", inv.No);
    }
}`]]},
'Types of Constructors in C#':{u:['Copy constructors clone a cart for "save for later"; static ones load reference data once.','Constructor chaining avoids duplicate init code.'],
e:[['Chaining for defaults','Several entry points, one place for the real initialisation.',`
public class Notification
{
    public string To { get; } public string Channel { get; }
    public Notification(string to) : this(to, "Email") { }
    public Notification(string to, string channel)
    {
        To = to; Channel = channel;
    }
}`]]},
'Why We Need Constructors in C#':{u:['Prevent invalid orders, such as an order with no items, from ever existing.','Required dependencies are obvious from the constructor signature.'],
e:[['Always-valid entity','The constructor enforces business invariants.',`
public class Order
{
    public IReadOnlyList<string> Items { get; }
    public Order(IEnumerable<string> items)
    {
        var list = items.ToList();
        if (list.Count == 0) throw new ArgumentException("Order needs at least one item");
        Items = list;
    }
}`]]},
'Static vs Non-Static Constructors in C#':{u:['Load currency rates or a config file once per application, not per object.','Static constructors run lazily and thread-safely, exactly once.'],
e:[['Load reference data once','Static constructor initialises shared data.',`
public class TaxRates
{
    public static readonly Dictionary<string, decimal> ByState;
    static TaxRates()
    {
        ByState = new() { ["KA"] = 0.18m, ["MH"] = 0.18m };
        Console.WriteLine("Tax rates loaded once");
    }
}`]]},
'Private Constructors in C#':{u:['A single app-wide settings or logger instance (singleton).','Factory methods that validate input before creating objects.'],
e:[['Factory with private constructor','Force creation through a validating method.',`
public class Email
{
    public string Value { get; }
    private Email(string v) => Value = v;
    public static Email? TryCreate(string v) =>
        v.Contains('@') ? new Email(v) : null;
}`]]},
'Destructors in C#':{u:['Rarely written in business code; used as a safety net for unmanaged handles.','Prefer IDisposable and using for files, sockets and DB connections.'],
e:[['Dispose pattern','Deterministic cleanup with using.',`
public sealed class ReportFile : IDisposable
{
    private readonly FileStream _fs = File.Create("report.txt");
    public void Write(string s) => _fs.Write(Encoding.UTF8.GetBytes(s));
    public void Dispose() => _fs.Dispose();
}
using (var r = new ReportFile()) { r.Write("Q4"); } // closed here`]]},
'Garbage Collection in C#.NET':{u:['Memory leaks from forgotten event subscriptions or static caches slowly crash long-running services.','Fewer allocations in hot APIs means fewer GC pauses and better latency.'],
e:[['A classic leak and its fix','Static events keep subscribers alive forever.',`
public static class AppEvents { public static event Action? Tick; }

public class Widget : IDisposable
{
    public Widget() => AppEvents.Tick += OnTick;
    void OnTick() { }
    public void Dispose() => AppEvents.Tick -= OnTick; // without this, never collected
}`]],
x:{'Gen 0':{p:['Most objects die young: a request DTO lives for milliseconds. So new objects go to Gen 0, which is small and collected often and fast.','Objects that survive a collection are promoted to Gen 1, then Gen 2. Gen 2 collections are rare and more expensive. Objects over 85 KB go straight to the Large Object Heap.'],g:'New object>Gen 0>survives>Gen 1>survives>Gen 2'}}},
'Access Specifiers in C#':{u:['Hide internal pricing calculations; expose only PlaceOrder() to other modules.','internal keeps a library\'s helpers invisible to other projects.'],
e:[['Expose the minimum','Public API small, internals hidden.',`
public class PricingEngine
{
    public decimal FinalPrice(decimal basePrice) => basePrice - Discount(basePrice) + Tax(basePrice);
    private decimal Discount(decimal p) => p * 0.1m;
    protected virtual decimal Tax(decimal p) => p * 0.18m;
}
internal class PricingCache { }`]]},
'Encapsulation in C#':{u:['A bank balance can only change through Deposit and Withdraw, never by direct assignment.','Encapsulated entities keep business rules in one place.'],
e:[['Read-only collection exposure','Callers can read items but must use AddItem to change them.',`
public class Cart
{
    private readonly List<string> _items = new();
    public IReadOnlyList<string> Items => _items;
    public void AddItem(string sku)
    {
        if (_items.Count >= 20) throw new InvalidOperationException("Cart full");
        _items.Add(sku);
    }
}`]]},
'Abstraction in C#':{u:['Checkout calls IPaymentGateway.Charge() without caring if it is Razorpay or Stripe.','Abstractions let you swap infrastructure and mock it in tests.'],
e:[['Swap providers without changing checkout','The caller depends only on the interface.',`
public interface ISmsSender { Task SendAsync(string phone, string text); }
public class TwilioSms : ISmsSender { public Task SendAsync(string p, string t) => Task.CompletedTask; }
public class FakeSms : ISmsSender { public Task SendAsync(string p, string t) { Console.WriteLine(t); return Task.CompletedTask; } }

public class OtpService(ISmsSender sms)
{
    public Task Send(string phone) => sms.SendAsync(phone, "Your OTP is 4821");
}`]]},
'Inheritance in C#':{u:['All entities share Id, CreatedAt and UpdatedAt through a BaseEntity.','Reuse common controller or service behaviour.'],
e:[['BaseEntity for audit fields','A common base class for EF Core entities.',`
public abstract class BaseEntity
{
    public int Id { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
public class Product : BaseEntity { public string Name { get; set; } = ""; }
public class Customer : BaseEntity { public string Email { get; set; } = ""; }`]]},
'Types of Inheritance in C#':{u:['Hierarchical: Employee has Manager, Developer and Intern.','Interfaces give a class several roles: IExportable and IAuditable.'],
e:[['Roles through interfaces','A class can play many roles.',`
public interface IExportable { string ToCsv(); }
public interface IAuditable { DateTime ModifiedAt { get; } }
public class Invoice : IExportable, IAuditable
{
    public DateTime ModifiedAt { get; } = DateTime.UtcNow;
    public string ToCsv() => "INV-1,500";
}`]]},
'How to use Inheritance in Application Development':{u:['Payroll: every employee type calculates pay differently but is processed by one loop.','Prefer composition when the relationship is "has a" rather than "is a".'],
e:[['Composition over inheritance','Inject behaviour instead of deep class trees.',`
public interface IBonusPolicy { decimal Bonus(decimal salary); }
public class SalesBonus : IBonusPolicy { public decimal Bonus(decimal s) => s * 0.2m; }

public class Employee(string name, decimal salary, IBonusPolicy policy)
{
    public decimal TotalPay() => salary + policy.Bonus(salary);
}`]]},
'Abstract Class and Abstract Methods in C#':{u:['A base Notification defines Send(); Email, SMS and Push implement the delivery.','Abstract classes share code; interfaces only define a contract.'],
e:[['Shared code plus required parts','Base handles logging; children supply delivery.',`
public abstract class Notifier
{
    public void Notify(string msg)
    {
        Console.WriteLine($"[{DateTime.Now:T}] sending");
        Deliver(msg);
    }
    protected abstract void Deliver(string msg);
}
public class PushNotifier : Notifier
{
    protected override void Deliver(string m) => Console.WriteLine($"Push: {m}");
}`]]},
'How to Use Abstract Classes and Methods in C# Application':{u:['Report exports (PDF, Excel, CSV) share connect, query and close steps.','Background job base classes handle logging and errors for every job.'],
e:[['Base background job','Every job gets error handling for free.',`
public abstract class JobBase
{
    public async Task RunAsync()
    {
        try { await ExecuteAsync(); Console.WriteLine($"{GetType().Name} ok"); }
        catch (Exception ex) { Console.WriteLine($"{GetType().Name} failed: {ex.Message}"); }
    }
    protected abstract Task ExecuteAsync();
}
public class CleanupJob : JobBase { protected override Task ExecuteAsync() => Task.Delay(10); }`]]},
'Interface in C#':{u:['Repositories, payment gateways and notifiers are interfaces so they can be swapped and mocked.','Interfaces are the basis of dependency injection in ASP.NET Core.'],
e:[['Repository interface with a fake for tests','Unit tests use an in-memory version.',`
public interface IProductRepo { Product? Find(int id); }
public class SqlProductRepo : IProductRepo { public Product? Find(int id) => null; /* EF */ }
public class FakeProductRepo : IProductRepo
{
    public Product? Find(int id) => new Product(id, "Test");
}
public record Product(int Id, string Name);`]],
x:{'Contract':{p:['An interface lists members without implementation (default interface methods aside). Any class that implements it must provide them all.','Code that depends on the interface does not know or care which class it gets, which is what makes DI, mocking and plug-in designs possible.'],g:'Controller>depends on IRepo>DI gives SqlRepo>Tests give FakeRepo'}}},
'Polymorphism in C#':{u:['One loop processes UPI, card and wallet payments; each type knows how to process itself.','Adding a new payment type needs a new class, not edits to existing code.'],
e:[['Payment processing loop','New types plug in without touching the loop.',`
abstract class Payment { public abstract string Pay(decimal amt); }
class Upi : Payment { public override string Pay(decimal a) => $"UPI {a}"; }
class Card : Payment { public override string Pay(decimal a) => $"Card {a} + 2% fee"; }

foreach (Payment p in new Payment[] { new Upi(), new Card() })
    Console.WriteLine(p.Pay(1000));`]]},
'Method Overloading in C#':{u:['A SendNotification(user), SendNotification(email, text) family covers each caller\'s needs.','Framework APIs like Console.WriteLine have many overloads.'],
e:[['Search overloads','Same intent, different inputs.',`
class ProductSearch
{
    public List<string> Find(string name) => new() { name };
    public List<string> Find(decimal min, decimal max) => new() { $"{min}-{max}" };
    public List<string> Find(string category, int page) => new() { $"{category} p{page}" };
}`]]},
'Operator Overloading in C#':{u:['Money + Money, Quantity * Price read like the business language.','Value objects in domain-driven design.'],
e:[['Money with currency check','Operators can enforce rules too.',`
public record Money(decimal Amount, string Currency)
{
    public static Money operator +(Money a, Money b) =>
        a.Currency == b.Currency ? new(a.Amount + b.Amount, a.Currency)
                                 : throw new InvalidOperationException("Currency mismatch");
}
var total = new Money(100, "INR") + new Money(50, "INR");`]]},
'Method Overriding in C#':{u:['Premium customers override the base discount calculation.','ToString, Equals and framework hooks are overridden every day.'],
e:[['Override with base call','Extend instead of replacing.',`
public class Customer { public virtual decimal Discount(decimal amt) => amt * 0.05m; }
public class PremiumCustomer : Customer
{
    public override decimal Discount(decimal amt) => base.Discount(amt) + 100;
}
Customer c = new PremiumCustomer();
Console.WriteLine(c.Discount(2000)); // 200`]]},
'Method Hiding in C#':{u:['Rare: used when a base library adds a method that clashes with yours.','Usually a warning sign; prefer override.'],
e:[['Why hiding surprises people','Behaviour depends on the variable type, not the object.',`
class Report { public string Title() => "Report"; }
class SalesReport : Report { public new string Title() => "Sales"; }

var s = new SalesReport();
Report r = s;
Console.WriteLine(s.Title()); // Sales
Console.WriteLine(r.Title()); // Report  - same object!`]]},

'Introduction to ASP.NET Core Framework':{u:['Build customer portals, admin dashboards and APIs for mobile apps on one framework.','Runs in Docker on Linux, Azure, AWS or on-premises IIS.'],
e:[['Minimal API in a few lines','A working JSON endpoint.',`
var app = WebApplication.Create(args);
var products = new List<string> { "Pen", "Book" };
app.MapGet("/products", () => products);
app.MapPost("/products", (string name) => { products.Add(name); return Results.Created($"/products/{name}", name); });
app.Run();`]]},
'ASP.NET Core Environment Setup':{u:['A consistent SDK version across the team avoids "works on my machine".','global.json pins the SDK for CI builds.'],
e:[['Pin the SDK with global.json','Everyone builds with the same version.',`
dotnet new globaljson --sdk-version 9.0.100
// global.json
{
  "sdk": { "version": "9.0.100", "rollForward": "latestFeature" }
}`]]},
'Creating ASP.NET Core Web Application':{u:['Start new microservices from a standard template.','Choose webapi, mvc, razor or blazor depending on the UI.'],
e:[['Common templates','Pick the template that matches the product.',`
dotnet new list
dotnet new webapi -n Orders.Api --use-controllers
dotnet new mvc -n Admin.Portal
dotnet new blazor -n Customer.App`]]},
'ASP.NET Core Project File':{u:['Central package versions keep every service on the same library versions.','Build settings like warnings-as-errors enforce quality.'],
e:[['Stricter build settings','Treat warnings as errors and generate docs for Swagger.',`
<PropertyGroup>
  <TargetFramework>net9.0</TargetFramework>
  <Nullable>enable</Nullable>
  <TreatWarningsAsErrors>true</TreatWarningsAsErrors>
  <GenerateDocumentationFile>true</GenerateDocumentationFile>
</PropertyGroup>`]]},
'ASP.NET Core Main Method':{u:['Program.cs is where you wire the database, auth, logging and health checks for the service.','Order of registrations and middleware decides app behaviour.'],
e:[['Realistic Program.cs','DB, auth, Swagger and health checks.',`
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDb>(o => o.UseSqlServer(builder.Configuration.GetConnectionString("Default")));
builder.Services.AddControllers();
builder.Services.AddAuthentication("Bearer").AddJwtBearer();
builder.Services.AddHealthChecks();
var app = builder.Build();
app.UseAuthentication(); app.UseAuthorization();
app.MapControllers(); app.MapHealthChecks("/health");
app.Run();`]]},
'ASP.NET Core InProcess Hosting':{u:['Windows servers with IIS get the best throughput in-process.','Default for IIS deployments since .NET Core 3.'],
e:[['web.config generated on publish','IIS reads this to host the app.',`
<aspNetCore processPath="dotnet"
            arguments=".\\Shop.Api.dll"
            hostingModel="inprocess"
            stdoutLogEnabled="false" />`]],
x:{'ASP.NET Core Module':{p:['ANCM is a native IIS module. In-process mode it loads the .NET runtime inside w3wp.exe and passes requests straight to the app through IISHttpServer, with no network hop.','Out-of-process mode it instead starts a Kestrel process and proxies HTTP to it.'],g:'Client>IIS w3wp.exe>ANCM>App in same process'}}},
'Owin':{u:['Explains why ASP.NET Core has a pluggable middleware pipeline.','Mostly relevant when maintaining older .NET Framework apps.'],
e:[['OWIN-style middleware in Core','The same idea, in today\'s API.',`
app.Use(async (context, next) =>
{
    context.Response.Headers["X-App"] = "Shop";
    await next(context);
});`]]},
'Katana':{u:['Maintaining older Web API 2 apps that self-host with Katana.','Migration path to ASP.NET Core middleware.'],
e:[['Self-host with Katana (legacy)','How older services ran without IIS.',`
using (WebApp.Start<Startup>("http://localhost:9000"))
{
    Console.WriteLine("Running on 9000");
    Console.ReadLine();
}`]]},
'Kestrel Web Server in ASP.NET Core':{u:['Runs every ASP.NET Core app in Docker and Kubernetes, usually behind Nginx or a load balancer.','Configurable limits protect against oversized uploads.'],
e:[['Kestrel settings in appsettings.json','Configure endpoints without code changes.',`
{
  "Kestrel": {
    "Endpoints": {
      "Http": { "Url": "http://0.0.0.0:8080" }
    },
    "Limits": { "MaxConcurrentConnections": 1000 }
  }
}`]]},
'ASP.NET Core OutOfProcess Hosting':{u:['Useful when you need process isolation or to run several apps per site.','Same model used with Nginx or Apache on Linux.'],
e:[['Nginx reverse proxy (Linux equivalent)','Nginx forwards to Kestrel like IIS does out-of-process.',`
server {
    listen 80;
    location / {
        proxy_pass http://localhost:5000;
        proxy_set_header Host $host;
    }
}`]]},
'ASP.NET Core launchSettings.json file':{u:['Developers switch between local profiles (Development, Staging) in one click.','Never relied on in production; servers use real environment variables.'],
e:[['Add a staging profile','Test staging config locally.',`
"staging": {
  "commandName": "Project",
  "applicationUrl": "http://localhost:5080",
  "environmentVariables": { "ASPNETCORE_ENVIRONMENT": "Staging" }
}`]]},
'ASP.NET Core Startup Class':{u:['You will meet Startup.cs when maintaining apps built before .NET 6.','Migrating means moving ConfigureServices and Configure into Program.cs.'],
e:[['Startup to Program.cs mapping','Where each piece goes in modern apps.',`
// ConfigureServices(services)  ->  builder.Services.Add...()
// Configure(app)               ->  app.Use...() after builder.Build()
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
var app = builder.Build();
app.MapControllers();
app.Run();`]]},
'ASP.NET Core appsettings.json file':{u:['Different DB servers, API keys and feature flags per environment without code changes.','Options pattern gives strongly typed settings.'],
e:[['Options pattern','Bind a JSON section to a class and inject it.',`
public class SmtpOptions { public string Host { get; set; } = ""; public int Port { get; set; } }

builder.Services.Configure<SmtpOptions>(builder.Configuration.GetSection("Smtp"));

public class Mailer(IOptions<SmtpOptions> opt)
{
    public void Send() => Console.WriteLine($"Using {opt.Value.Host}:{opt.Value.Port}");
}`]],
x:{'Env file':{p:['Configuration providers are layered; later ones override earlier ones: appsettings.json, then appsettings.{Environment}.json, then user secrets (in Development), then environment variables, then command-line arguments.','So you keep safe defaults in the base file and override secrets per environment.'],g:'appsettings.json>appsettings.Production.json>Env vars>Command line>Final value'}}},
'ASP.NET Core Middleware':{u:['Request logging, correlation IDs, tenant detection and rate limiting all live in middleware.','Cross-cutting concerns stay out of controllers.'],
e:[['Correlation ID middleware class','Tag every request so logs can be traced across services.',`
public class CorrelationMiddleware(RequestDelegate next)
{
    public async Task Invoke(HttpContext ctx)
    {
        var id = ctx.Request.Headers["X-Correlation-Id"].FirstOrDefault() ?? Guid.NewGuid().ToString();
        ctx.Response.Headers["X-Correlation-Id"] = id;
        await next(ctx);
    }
}
app.UseMiddleware<CorrelationMiddleware>();`]],
x:{'MW 1 in':{p:['Each middleware receives HttpContext and a next delegate. Code before await next() runs on the way in; code after it runs on the way out, in reverse order.','A middleware can short-circuit by not calling next, for example returning 401 or a cached response.'],g:'Request>MW1 before>MW2 before>Endpoint>MW2 after>MW1 after>Response'}}},
'ASP.NET Core Request Processing Pipeline':{u:['Wrong middleware order is a common production bug, such as auth placed after endpoints.','Short-circuiting static files and health checks early saves work.'],
e:[['Production pipeline','A typical order for a real API.',`
app.UseExceptionHandler("/error");
app.UseHsts();
app.UseHttpsRedirection();
app.UseCors("web");
app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();`]]},
'wwwroot folder in ASP.NET Core':{u:['Serve a built React or Angular front end from the same app as the API.','Company logos, PDFs and downloadable templates.'],
e:[['Host a SPA with fallback','Unknown routes return index.html for client-side routing.',`
app.UseDefaultFiles();
app.UseStaticFiles();
app.MapControllers();
app.MapFallbackToFile("index.html");`]]},
'Static Files Middleware in ASP.NET Core':{u:['Cache CSS and JS in browsers for faster pages.','Serve user documents from a separate folder with access control.'],
e:[['Browser caching headers','Static assets cached for a week.',`
app.UseStaticFiles(new StaticFileOptions
{
    OnPrepareResponse = ctx =>
        ctx.Context.Response.Headers["Cache-Control"] = "public,max-age=604800"
});`]]},
'Configuring Default Page in ASP.NET Core':{u:['Landing page for internal tools or a maintenance page.','Custom default file names such as home.html.'],
e:[['Custom default file','Serve home.html at /.',`
var options = new DefaultFilesOptions();
options.DefaultFileNames.Clear();
options.DefaultFileNames.Add("home.html");
app.UseDefaultFiles(options);
app.UseStaticFiles();`]]},
'Developer Exception Page Middleware in ASP.NET Core':{u:['Fast debugging locally; never expose stack traces to customers in production.','Production shows a friendly page and logs details.'],
e:[['ProblemDetails in production','Standard JSON errors for API clients.',`
builder.Services.AddProblemDetails();
var app = builder.Build();
if (!app.Environment.IsDevelopment())
    app.UseExceptionHandler();
app.UseStatusCodePages();`]]},
'ASP.NET Core Command Line Interface':{u:['CI/CD pipelines build, test and publish with the same commands developers use.','EF Core migrations and tools run from the CLI.'],
e:[['CI pipeline commands','What a build server runs.',`
dotnet restore
dotnet build -c Release --no-restore
dotnet test -c Release --no-build
dotnet ef database update
dotnet publish -c Release -o ./publish`]]},
'ASP.NET Core Dependency Injection':{u:['Swap a real email sender for a fake one in tests; change DB provider in one line.','Lifetimes matter: a DbContext is scoped per request; a cache is a singleton.'],
e:[['Lifetimes side by side','Pick the right lifetime for each service.',`
builder.Services.AddSingleton<ICache, MemoryCache>();      // one for the app
builder.Services.AddScoped<IOrderRepo, OrderRepo>();        // one per request
builder.Services.AddTransient<IPdfBuilder, PdfBuilder>();   // new every time
// never inject Scoped into Singleton: captive dependency bug`],['Inject into minimal APIs','Services arrive as handler parameters.',`
app.MapGet("/orders/{id}", async (int id, IOrderRepo repo) =>
    await repo.FindAsync(id) is { } o ? Results.Ok(o) : Results.NotFound());`]],
x:{'Resolve':{p:['The container keeps a map from service type to implementation and lifetime. When a controller is needed, it inspects the constructor, resolves each parameter recursively, and builds the whole object graph.','Singleton: created once. Scoped: once per HTTP request. Transient: every time it is requested.'],g:'Controller needed>Read constructor>Resolve IRepo>Resolve DbContext>Build graph>Inject'}}},

'Restful Api Guide line':{u:['Consistent APIs let mobile, web and partner teams integrate without constant questions.','Correct status codes make monitoring and client error handling reliable.'],
e:[['Consistent error shape','Every error returns ProblemDetails.',`
HTTP/1.1 400 Bad Request
Content-Type: application/problem+json

{
  "title": "Validation failed",
  "status": 400,
  "errors": { "email": ["Email is required"] }
}`]],
x:{'Verb':{p:['GET reads and must not change data. POST creates. PUT replaces a whole resource. PATCH changes part of it. DELETE removes it.','GET, PUT and DELETE are idempotent: repeating the same request leaves the same result. POST is not, so retries can create duplicates unless you use an idempotency key.'],g:'GET read>POST create>PUT replace>PATCH update>DELETE remove'}}},
'What is Web API?':{u:['A mobile app, website and partner system all read orders from the same API.','Microservices talk to each other through HTTP APIs.'],
e:[['Minimal API version','Same endpoint, without a controller.',`
app.MapGet("/api/products", () => new[] { "Pen", "Book" });
app.MapGet("/api/products/{id:int}", (int id) => id == 1 ? Results.Ok("Pen") : Results.NotFound());`]]},
'Create Web API Project in Visual Studio code':{u:['Fast setup for new microservices with a consistent structure.','VS Code works the same on Windows, Linux and macOS.'],
e:[['Add common packages','Most APIs need EF Core and Swagger.',`
dotnet add package Microsoft.EntityFrameworkCore.SqlServer
dotnet add package Microsoft.EntityFrameworkCore.Design
dotnet add package Swashbuckle.AspNetCore
dotnet tool install --global dotnet-ef`]]},
'Test Web API':{u:['QA and front-end teams test endpoints before the UI exists.','Automated integration tests stop regressions.'],
e:[['Integration test with WebApplicationFactory','Run the whole API in memory in a test.',`
public class ProductsTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;
    public ProductsTests(WebApplicationFactory<Program> f) => _client = f.CreateClient();

    [Fact]
    public async Task Get_returns_ok()
    {
        var res = await _client.GetAsync("/api/products");
        Assert.Equal(HttpStatusCode.OK, res.StatusCode);
    }
}`]]},
'Web API Controllers':{u:['One controller per business resource: Orders, Customers, Invoices.','Thin controllers delegate to services, keeping logic testable.'],
e:[['Thin controller','Controller handles HTTP; service handles business rules.',`
[ApiController, Route("api/orders")]
public class OrdersController(IOrderService svc) : ControllerBase
{
    [HttpPost]
    public async Task<IActionResult> Place(PlaceOrderDto dto)
    {
        var id = await svc.PlaceAsync(dto);
        return CreatedAtAction(nameof(Get), new { id }, null);
    }
    [HttpGet("{id}")] public Task<OrderDto?> Get(int id) => svc.GetAsync(id);
}`]]},
'Configure Web API':{u:['Angular or React front ends on another domain need CORS.','JSON settings must match what clients expect (camelCase, enums as strings).'],
e:[['Enums as strings','Clients see "Shipped" instead of 2.',`
builder.Services.AddControllers().AddJsonOptions(o =>
{
    o.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
    o.JsonSerializerOptions.DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull;
});`]]},
'Routing in ASP.NET Web API':{u:['Clean URLs like /api/customers/42/orders mirror business relationships.','Versioned routes let old mobile apps keep working.'],
e:[['Nested resource routes','Orders belonging to a customer.',`
[ApiController, Route("api/customers/{customerId:int}/orders")]
public class CustomerOrdersController : ControllerBase
{
    [HttpGet] public IActionResult List(int customerId) => Ok($"orders of {customerId}");
    [HttpGet("{orderId:int}")] public IActionResult One(int customerId, int orderId) => Ok(orderId);
}`]]},
'Parameter Binding in ASP.NET Web API':{u:['Search screens send filters as query strings; forms send JSON bodies.','Multi-tenant apps read the tenant from a header.'],
e:[['Search filter object from query','Bind many query values into one class.',`
public class ProductFilter
{
    public string? Category { get; set; }
    public decimal? MaxPrice { get; set; }
    public int Page { get; set; } = 1;
}
[HttpGet]
public IActionResult Search([FromQuery] ProductFilter f) => Ok(f);
// GET /api/products?category=pens&maxPrice=100&page=2`]]},
'Return Types of Web API Action Method':{u:['Clients rely on 201 for created, 404 for missing and 400 for bad input.','ActionResult<T> documents the response type for Swagger.'],
e:[['Typed results in minimal APIs','Results<T1,T2> documents every outcome.',`
app.MapGet("/orders/{id}", Results<Ok<Order>, NotFound> (int id, AppDb db) =>
    db.Orders.Find(id) is { } o ? TypedResults.Ok(o) : TypedResults.NotFound());`]]},
'Request, Response Formats in ASP.NET Web API':{u:['Partner systems sometimes need XML while your apps use JSON.','Correct Content-Type headers prevent parsing errors.'],
e:[['Force JSON output','Produces attribute fixes the response type.',`
[HttpGet]
[Produces("application/json")]
public IActionResult Get() => Ok(new { status = "ok" });`]]},
'Media Type Formatters in ASP.NET Web API':{u:['Government or banking integrations that still require XML.','CSV export endpoints via a custom output formatter.'],
e:[['Custom CSV output formatter','Return text/csv when the client asks for it.',`
public class CsvFormatter : TextOutputFormatter
{
    public CsvFormatter() { SupportedMediaTypes.Add("text/csv"); SupportedEncodings.Add(Encoding.UTF8); }
    public override async Task WriteResponseBodyAsync(OutputFormatterWriteContext ctx, Encoding enc)
    {
        foreach (var item in (IEnumerable<object>)ctx.Object!)
            await ctx.HttpContext.Response.WriteAsync(item + Environment.NewLine);
    }
}`]]},
'Web API Filters':{u:['Audit logging of who changed what, on every write endpoint.','Validation and exception filters keep controllers clean.'],
e:[['Timing filter as an attribute','Measure only the actions you mark.',`
public class TimedAttribute : ActionFilterAttribute
{
    private Stopwatch _sw = new();
    public override void OnActionExecuting(ActionExecutingContext c) => _sw = Stopwatch.StartNew();
    public override void OnActionExecuted(ActionExecutedContext c) =>
        Console.WriteLine($"{c.ActionDescriptor.DisplayName} took {_sw.ElapsedMilliseconds} ms");
}
[Timed, HttpGet] public IActionResult Report() => Ok();`]],
x:{'Action before':{p:['Filters run in a fixed order around the action: authorization filters, then resource filters, then model binding, then action filters, the action, exception filters, and result filters.','Middleware sees every request; filters see only MVC actions and have access to action arguments and results.'],g:'Authorization>Resource>Model binding>Action filter>Action>Result filter'}}},
'Configure Dependency Injection in ASP.NET Web API':{u:['Swap SQL repository for an in-memory one in tests.','Keep controllers free of new keywords for services.'],
e:[['Register by convention with Scrutor','Register every repository automatically.',`
// dotnet add package Scrutor
builder.Services.Scan(s => s
    .FromAssemblyOf<ProductRepo>()
    .AddClasses(c => c.Where(t => t.Name.EndsWith("Repo")))
    .AsImplementedInterfaces()
    .WithScopedLifetime());`]]},
'Create Web API for CRUD':{u:['Admin screens for products, customers and employees are CRUD over an API.','The basis of almost every line-of-business application.'],
e:[['CRUD with EF Core','Real persistence instead of an in-memory list.',`
public class AppDb(DbContextOptions<AppDb> o) : DbContext(o)
{
    public DbSet<Product> Products => Set<Product>();
}
builder.Services.AddDbContext<AppDb>(o => o.UseSqlServer(cs));
// controller
[HttpGet] public async Task<List<Product>> All() => await _db.Products.AsNoTracking().ToListAsync();`]]},
'Implement Get Method':{u:['Product listing pages with paging and filters.','Detail pages load one item by id.'],
e:[['Paged list with EF Core','Never return thousands of rows at once.',`
[HttpGet]
public async Task<IActionResult> List(int page = 1, int size = 20)
{
    var items = await _db.Products.OrderBy(p => p.Id)
        .Skip((page - 1) * size).Take(size).ToListAsync();
    var total = await _db.Products.CountAsync();
    return Ok(new { items, total, page, size });
}`]]},
'Implement Post Method':{u:['Placing an order, registering a user, submitting a leave request.','Validation stops bad data at the door.'],
e:[['Validation with data annotations','[ApiController] returns 400 automatically when invalid.',`
public class CreateProductDto
{
    [Required, StringLength(100)] public string Name { get; set; } = "";
    [Range(1, 100000)] public decimal Price { get; set; }
}
[HttpPost]
public async Task<IActionResult> Create(CreateProductDto dto)
{
    var p = new Product { Name = dto.Name, Price = dto.Price };
    _db.Add(p); await _db.SaveChangesAsync();
    return CreatedAtAction(nameof(Get), new { id = p.Id }, p);
}`]]},
'Implement Put Method':{u:['Edit a customer profile or update product details.','Concurrency tokens prevent two admins overwriting each other.'],
e:[['Update with EF Core and concurrency','RowVersion catches conflicting edits.',`
[HttpPut("{id}")]
public async Task<IActionResult> Update(int id, UpdateProductDto dto)
{
    var p = await _db.Products.FindAsync(id);
    if (p is null) return NotFound();
    p.Name = dto.Name; p.Price = dto.Price;
    try { await _db.SaveChangesAsync(); }
    catch (DbUpdateConcurrencyException) { return Conflict("Changed by someone else"); }
    return NoContent();
}`]]},
'Implement Delete Method':{u:['Remove a cart item, cancel a draft, deactivate a user.','Soft delete keeps history for audits.'],
e:[['Soft delete','Mark as deleted instead of removing the row.',`
[HttpDelete("{id}")]
public async Task<IActionResult> Delete(int id)
{
    var p = await _db.Products.FindAsync(id);
    if (p is null) return NotFound();
    p.IsDeleted = true; p.DeletedAt = DateTime.UtcNow;
    await _db.SaveChangesAsync();
    return NoContent();
}
// global filter: modelBuilder.Entity<Product>().HasQueryFilter(p => !p.IsDeleted);`]]},
'Consume Web API using HttpClient':{u:['Call payment gateways, SMS providers, or other internal microservices.','IHttpClientFactory avoids socket exhaustion from creating clients repeatedly.'],
e:[['Resilience with retries','Microsoft.Extensions.Http.Resilience adds retries and timeouts.',`
// dotnet add package Microsoft.Extensions.Http.Resilience
builder.Services.AddHttpClient<PaymentClient>(c =>
        c.BaseAddress = new Uri("https://payments.example.com/"))
    .AddStandardResilienceHandler();`]],
x:{'Register':{p:['Creating new HttpClient() per call leaves sockets in TIME_WAIT and can exhaust ports under load. A single static client never notices DNS changes.','IHttpClientFactory pools the underlying handlers, recycles them every few minutes, and lets you attach retries, logging and auth headers in one place.'],g:'Service asks for client>Factory>Pooled handler>Retry / timeout policies>HTTP call'}}},
'Implement Get Method (client)':{u:['Show live exchange rates or shipment status from a partner API.','Read data from another microservice.'],
e:[['Handle errors and 404','Check the status before reading JSON.',`
var res = await http.GetAsync($"api/products/{id}");
if (res.StatusCode == HttpStatusCode.NotFound) return null;
res.EnsureSuccessStatusCode();
return await res.Content.ReadFromJsonAsync<Product>();`]]},
'Implement Post Method (client)':{u:['Submit an order to a fulfilment partner.','Send events to an analytics service.'],
e:[['Read the created resource','Deserialize the response body after POST.',`
var res = await http.PostAsJsonAsync("api/orders", new { customerId = 7, items = new[] { "PEN" } });
if (!res.IsSuccessStatusCode)
{
    var problem = await res.Content.ReadAsStringAsync();
    throw new Exception($"Order failed: {problem}");
}
var created = await res.Content.ReadFromJsonAsync<OrderDto>();`]]},
'Implement Put Method (client)':{u:['Sync profile edits to a CRM.','Update stock counts in a warehouse system.'],
e:[['Send an auth header','Most real APIs need a bearer token.',`
http.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);
var res = await http.PutAsJsonAsync("api/customers/7", new { name = "Asha K" });
res.EnsureSuccessStatusCode();`]]},
'Implement Delete Method (client)':{u:['Cancel a subscription in a billing system.','Remove a webhook registration.'],
e:[['Delete with cancellation','Stop the call if the user navigates away.',`
using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(10));
var res = await http.DeleteAsync("api/subscriptions/55", cts.Token);
Console.WriteLine(res.StatusCode);`]]},
'Swagger':{u:['Front-end and partner teams explore and try the API without asking backend devs.','Generate typed clients (NSwag) from the OpenAPI file.'],
e:[['JWT button in Swagger UI','Let testers paste a token to call secured endpoints.',`
builder.Services.AddSwaggerGen(c =>
{
    c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    { Type = SecuritySchemeType.Http, Scheme = "bearer", BearerFormat = "JWT" });
    c.AddSecurityRequirement(new OpenApiSecurityRequirement {
        { new OpenApiSecurityScheme { Reference = new OpenApiReference { Type = ReferenceType.SecurityScheme, Id = "Bearer" } }, Array.Empty<string>() } });
});`]]},
'Layered architecture overview':{u:['Teams change the database or UI without rewriting business rules.','Business logic in the Domain layer is easy to unit test.'],
e:[['A request through the layers','Each layer has one job.',`
// Api
[HttpPost] public Task<int> Place(PlaceOrderDto dto) => _svc.PlaceAsync(dto);
// Application
public async Task<int> PlaceAsync(PlaceOrderDto dto)
{ var order = Order.Create(dto.CustomerId, dto.Items); await _repo.AddAsync(order); return order.Id; }
// Domain
public static Order Create(int cust, List<string> items) => items.Count > 0 ? new Order(cust, items) : throw new DomainException("Empty");
// Infrastructure
public async Task AddAsync(Order o) { _db.Orders.Add(o); await _db.SaveChangesAsync(); }`]],
x:{'Domain':{p:['The Domain layer holds entities and business rules and depends on nothing else. Application orchestrates use cases. Infrastructure implements interfaces defined inward (repositories, email).','Dependencies point inward: outer layers know inner ones, never the reverse. That is the dependency inversion principle.'],g:'API>Application>Domain<Infrastructure'}}},
'Practicals':{u:['A template every new service in the org can start from.','Shared conventions speed up onboarding.'],
e:[['Wire the layers in Program.cs','Each layer registers its own services.',`
// Shop.Api/Program.cs
builder.Services
    .AddApplication()      // extension in Shop.Application
    .AddInfrastructure(builder.Configuration); // extension in Shop.Infrastructure`]]},
'Hangfire':{u:['Send welcome emails, generate monthly invoices, clean expired carts, sync with ERP nightly.','Jobs survive app restarts because they are stored in the database.'],
e:[['Recurring job with a service','Inject services into job classes.',`
public class InvoiceJob(IInvoiceService svc)
{
    public Task Run() => svc.GenerateMonthlyAsync();
}
RecurringJob.AddOrUpdate<InvoiceJob>("monthly-invoices", j => j.Run(), "0 2 1 * *"); // 2am on the 1st`],['Continuation job','Run a job after another succeeds.',`
var id = BackgroundJob.Enqueue(() => reports.Build(2026, 11));
BackgroundJob.ContinueJobWith(id, () => mailer.SendReport(2026, 11));`]],
x:{'Storage':{p:['Hangfire stores every job as a row with its method, arguments and state in SQL Server, Redis or another storage. That is why jobs survive restarts and can run on any server in a farm.','States move Enqueued, Processing, then Succeeded or Failed. Failed jobs are retried automatically with increasing delays (10 attempts by default).'],g:'Enqueued>Processing>Succeeded>or Failed>Scheduled retry'}}},
'Basic Concepts of Authentication, Authorization':{u:['Customers see only their orders; admins can refund; support can view but not delete.','Policies encode business rules such as "only managers approve over 1 lakh".'],
e:[['Policy-based authorization','Express business rules as policies.',`
builder.Services.AddAuthorization(o =>
{
    o.AddPolicy("CanApproveLarge", p => p.RequireRole("Manager").RequireClaim("dept", "finance"));
});
[Authorize(Policy = "CanApproveLarge")]
[HttpPost("{id}/approve")]
public IActionResult Approve(int id) => Ok();`]],
x:{'AuthN':{p:['Authentication answers "who are you?" It validates credentials or a token and builds a ClaimsPrincipal with claims like name, email and roles.','Authorization answers "what may you do?" It checks those claims against roles or policies. Failing authentication gives 401; being authenticated but not allowed gives 403.'],g:'Request + token>Authentication>ClaimsPrincipal>Authorization policy>Allow or 403'}}},
'Oauth 2.0, Keycloak':{u:['Single sign-on across all company apps with one Keycloak login.','Partners get scoped API access without sharing passwords.'],
e:[['Map Keycloak roles to ASP.NET roles','Keycloak puts roles in realm_access; map them on token validation.',`
o.Events = new JwtBearerEvents
{
    OnTokenValidated = ctx =>
    {
        var id = (ClaimsIdentity)ctx.Principal!.Identity!;
        var realm = ctx.Principal.FindFirst("realm_access")?.Value;
        if (realm != null)
            foreach (var r in JsonDocument.Parse(realm).RootElement.GetProperty("roles").EnumerateArray())
                id.AddClaim(new Claim(ClaimTypes.Role, r.GetString()!));
        return Task.CompletedTask;
    }
};`]],
x:{'Token':{p:['In the authorization code flow, the browser only receives a short-lived code. The app\'s back end exchanges it with Keycloak, using its client secret or PKCE, for an access token, a refresh token and an ID token.','The API never sees the password. It validates the access token\'s signature with Keycloak\'s public keys, plus its issuer, audience and expiry.'],g:'Login redirect>Keycloak login>Auth code>Exchange for tokens>API validates JWT'}}}
});
