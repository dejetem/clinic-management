using PluralHealth.Application;
using PluralHealth.Infrastructure;
using PluralHealth.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

// Configure Npgsql to disable DateTime kind checks
AppContext.SetSwitch("Npgsql.EnableLegacyTimestampBehavior", true);

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddApplication();
builder.Services.AddInfrastructure(builder.Configuration);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        builder =>
        {
            builder.AllowAnyOrigin()
                   .AllowAnyMethod()
                   .AllowAnyHeader();
        });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Auto-migrate database on startup with retry logic
using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
    var maxRetries = 5;
    var retryDelay = TimeSpan.FromSeconds(3);
    
    for (int i = 0; i < maxRetries; i++)
    {
        try 
        {
            Console.WriteLine($"Attempting to create database (attempt {i + 1}/{maxRetries})...");
            dbContext.Database.EnsureCreated();
            Console.WriteLine("Database created successfully!");
            break;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error creating database: {ex.Message}");
            if (i < maxRetries - 1)
            {
                Console.WriteLine($"Retrying in {retryDelay.TotalSeconds} seconds...");
                Thread.Sleep(retryDelay);
            }
            else
            {
                Console.WriteLine("Failed to create database after all retries.");
            }
        }
    }
}

app.UseCors("AllowAll");

app.UseAuthorization();

app.MapControllers();

app.Run();
