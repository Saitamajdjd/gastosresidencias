using GastosResidenciais.DTOs;
using GastosResidenciais.Services;
using Microsoft.AspNetCore.Mvc;

namespace GastosResidenciais.Controllers;

[ApiController]
[Route("api/pessoas")]
public class PessoasController : ControllerBase
{
    private readonly IPessoaService _service;

    public PessoasController(IPessoaService service)
    {
        _service = service;
    }

    /// <summary>Lista todas as pessoas cadastradas.</summary>
    [HttpGet]
    public async Task<IActionResult> Listar()
    {
        var pessoas = await _service.ListarAsync();
        return Ok(pessoas);
    }

    /// <summary>Cria uma nova pessoa.</summary>
    [HttpPost]
    public async Task<IActionResult> Criar([FromBody] CriarPessoaRequest request)
    {
        var criada = await _service.CriarAsync(request);
        return CreatedAtAction(nameof(Listar), new { id = criada.Id }, criada);
    }

    /// <summary>Exclui uma pessoa e todas as suas transações.</summary>
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Excluir(int id)
    {
        try
        {
            await _service.ExcluirAsync(id);
            return NoContent();
        }
        catch (KeyNotFoundException ex)
        {
            return NotFound(new { mensagem = ex.Message });
        }
    }
}
