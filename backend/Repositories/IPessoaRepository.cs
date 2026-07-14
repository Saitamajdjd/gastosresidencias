using GastosResidenciais.Entities;

namespace GastosResidenciais.Repositories;

public interface IPessoaRepository
{
    Task<List<Pessoa>> ListarAsync();
    Task<Pessoa?> ObterPorIdAsync(int id);
    Task<Pessoa> CriarAsync(Pessoa pessoa);
    Task ExcluirAsync(Pessoa pessoa);
}
