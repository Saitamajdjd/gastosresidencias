using GastosResidenciais.Services;
using Microsoft.AspNetCore.Mvc;

namespace GastosResidenciais.Controllers;

[ApiController]
[Route("api/resumo")]
public class ResumoController : ControllerBase
{
    private readonly IResumoService _service;

    public ResumoController(IResumoService service)
    {
        _service = service;
    }

    /// <summary>Retorna o resumo financeiro de todas as pessoas com totais gerais.</summary>
    [HttpGet]
    public async Task<IActionResult> ObterResumo()
    {
        var resumo = await _service.ObterResumoGeralAsync();
        return Ok(resumo);
    }
}
