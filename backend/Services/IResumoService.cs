using GastosResidenciais.DTOs;

namespace GastosResidenciais.Services;

public interface IResumoService
{
    Task<ResumoGeralDto> ObterResumoGeralAsync();
}
