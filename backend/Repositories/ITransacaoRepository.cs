using GastosResidenciais.Entities;

namespace GastosResidenciais.Repositories;

public interface ITransacaoRepository
{
    Task<List<Transacao>> ListarAsync();
    Task<Transacao> CriarAsync(Transacao transacao);
    Task<List<Transacao>> ListarPorPessoaAsync(int pessoaId);
}
