using GastosResidenciais.DTOs;

namespace GastosResidenciais.Services;

public interface IPessoaService
{
    Task<List<PessoaResponse>> ListarAsync();
    Task<PessoaResponse> CriarAsync(CriarPessoaRequest request);
    Task ExcluirAsync(int id);
}
