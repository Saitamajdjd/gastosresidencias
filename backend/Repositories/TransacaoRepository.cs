using GastosResidenciais.Data;
using GastosResidenciais.Entities;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.Repositories;

public class TransacaoRepository : ITransacaoRepository
{
    private readonly AppDbContext _db;

    public TransacaoRepository(AppDbContext db)
    {
        _db = db;
    }

    public async Task<List<Transacao>> ListarAsync()
    {
        // Inclui os dados da pessoa para retornar o nome junto com a transação
        return await _db.Transacoes
            .Include(t => t.Pessoa)
            .AsNoTracking()
            .ToListAsync();
    }

    public async Task<Transacao> CriarAsync(Transacao transacao)
    {
        _db.Transacoes.Add(transacao);
        await _db.SaveChangesAsync();
        return transacao;
    }

    public async Task<List<Transacao>> ListarPorPessoaAsync(int pessoaId)
    {
        return await _db.Transacoes
            .Where(t => t.PessoaId == pessoaId)
            .AsNoTracking()
            .ToListAsync();
    }
}
