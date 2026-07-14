using GastosResidenciais.DTOs;
using GastosResidenciais.Entities;
using GastosResidenciais.Repositories;

namespace GastosResidenciais.Services;

public class PessoaService : IPessoaService
{
    private readonly IPessoaRepository _repository;

    public PessoaService(IPessoaRepository repository)
    {
        _repository = repository;
    }

    public async Task<List<PessoaResponse>> ListarAsync()
    {
        var pessoas = await _repository.ListarAsync();
        return pessoas.Select(p => MapParaResponse(p)).ToList();
    }

    public async Task<PessoaResponse> CriarAsync(CriarPessoaRequest request)
    {
        var pessoa = new Pessoa
        {
            Nome = request.Nome.Trim(),
            Idade = request.Idade
        };

        var criada = await _repository.CriarAsync(pessoa);
        return MapParaResponse(criada);
    }

    public async Task ExcluirAsync(int id)
    {
        var pessoa = await _repository.ObterPorIdAsync(id);
        if (pessoa is null)
            throw new KeyNotFoundException($"Pessoa com id {id} não encontrada.");

        await _repository.ExcluirAsync(pessoa);
    }

    private static PessoaResponse MapParaResponse(Pessoa p) => new()
    {
        Id = p.Id,
        Nome = p.Nome,
        Idade = p.Idade
    };
}
