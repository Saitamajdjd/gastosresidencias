using GastosResidenciais.Data;
using GastosResidenciais.Repositories;
using GastosResidenciais.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// ── Banco de Dados ──────────────────────────────────────────────────────────
// SQLite: arquivo gastos.db criado na raiz do projeto backend.
// O banco é criado automaticamente se não existir (via MigrateAsync na startup).
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite("Data Source=gastos.db"));

// ── Injeção de Dependências ─────────────────────────────────────────────────
builder.Services.AddScoped<IPessoaRepository, PessoaRepository>();
builder.Services.AddScoped<ITransacaoRepository, TransacaoRepository>();
builder.Services.AddScoped<IPessoaService, PessoaService>();
builder.Services.AddScoped<ITransacaoService, TransacaoService>();
builder.Services.AddScoped<IResumoService, ResumoService>();

// ── Controllers e Swagger ───────────────────────────────────────────────────
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// ── CORS ────────────────────────────────────────────────────────────────────
// Permite que o frontend React (Vite, porta 5173) consuma a API sem erros de CORS.
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// ── Migrations automáticas ──────────────────────────────────────────────────
// Aplica as migrations pendentes e cria o banco caso não exista,
// sem precisar rodar "dotnet ef database update" manualmente em produção.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await db.Database.MigrateAsync();
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowFrontend");
app.MapControllers();

app.Run();
