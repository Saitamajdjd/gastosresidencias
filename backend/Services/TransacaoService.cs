using GastosResidenciais.DTOs;
using GastosResidenciais.Entities;
using GastosResidenciais.Repositories;

namespace GastosResidenciais.Services;

public class TransacaoService : ITransacaoService
{
    private readonly ITransacaoRepository _transacaoRepository;
    private readonly IPessoaRepository _pessoaRepository;

    public TransacaoService(ITransacaoRepository transacaoRepository, IPessoaRepository pessoaRepository)
    {
        _transacaoRepository = transacaoRepository;
        _pessoaRepository = pessoaRepository;
    }

    public async Task<List<TransacaoResponse>> ListarAsync()
    {
        var transacoes = await _transacaoRepository.ListarAsync();
        return transacoes.Select(t => MapParaResponse(t)).ToList();
    }

    public async Task<TransacaoResponse> CriarAsync(CriarTransacaoRequest request)
    {
        // Valida os tipos possíveis antes de qualquer outra coisa
        if (request.Tipo != "Receita" && request.Tipo != "Despesa")
            throw new ArgumentException("Tipo deve ser 'Receita' ou 'Despesa'.");

        // Verifica se a pessoa existe
        var pessoa = await _pessoaRepository.ObterPorIdAsync(request.PessoaId);
        if (pessoa is null)
            throw new KeyNotFoundException($"Pessoa com id {request.PessoaId} não encontrada.");

        // Regra de negócio: menores de 18 anos só podem ter transações do tipo Despesa.
        // Isso protege a integridade financeira do cadastro, impedindo que menores
        // registrem fontes de renda (receitas) no sistema.
        if (pessoa.Idade < 18 && request.Tipo == "Receita")
            throw new InvalidOperationException("Menores de idade só podem possuir despesas.");

        var transacao = new Transacao
        {
            Descricao = request.Descricao.Trim(),
            Valor = request.Valor,
            Tipo = request.Tipo,
            PessoaId = request.PessoaId
        };

        var criada = await _transacaoRepository.CriarAsync(transacao);

        // Carrega o nome da pessoa para retornar no response
        criada.Pessoa = pessoa;

        return MapParaResponse(criada);
    }

    private static TransacaoResponse MapParaResponse(Transacao t) => new()
    {
        Id = t.Id,
        Descricao = t.Descricao,
        Valor = t.Valor,
        Tipo = t.Tipo,
        PessoaId = t.PessoaId,
        NomePessoa = t.Pessoa?.Nome ?? string.Empty
    };
}
