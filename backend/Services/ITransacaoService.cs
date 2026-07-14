using GastosResidenciais.DTOs;

namespace GastosResidenciais.Services;

public interface ITransacaoService
{
    Task<List<TransacaoResponse>> ListarAsync();
    Task<TransacaoResponse> CriarAsync(CriarTransacaoRequest request);
}
