using GastosResidenciais.DTOs;
using GastosResidenciais.Services;
using Microsoft.AspNetCore.Mvc;

namespace GastosResidenciais.Controllers;

[ApiController]
[Route("api/transacoes")]
public class TransacoesController : ControllerBase
{
    private readonly ITransacaoService _service;

    public TransacoesController(ITransacaoService service)
    {
        _service = service;
    }

    /// <summary>Lista todas as transações cadastradas.</summary>
    [HttpGet]
    public async Task<IActionResult> Listar()
    {
        var transacoes = await _service.ListarAsync();
        return Ok(transacoes);
    }

    /// <summary>Cria uma nova transação.</summary>
    [HttpPost]
    public async Task<IActionResult> Criar([FromBody] CriarTransacaoRequest request)
    {
        try
        {
            var criada = await _service.CriarAsync(request);
            return CreatedAtAction(nameof(Listar), new { id = criada.Id }, criada);
        }
        catch (KeyNotFoundException ex)
        {
            return NotFound(new { mensagem = ex.Message });
        }
        catch (InvalidOperationException ex)
        {
            // Regra de negócio violada: menor de idade tentando cadastrar Receita
            return BadRequest(new { mensagem = ex.Message });
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { mensagem = ex.Message });
        }
    }
}
