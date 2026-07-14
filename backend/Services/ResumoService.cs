using GastosResidenciais.DTOs;
using GastosResidenciais.Repositories;

namespace GastosResidenciais.Services;

public class ResumoService : IResumoService
{
    private readonly IPessoaRepository _pessoaRepository;
    private readonly ITransacaoRepository _transacaoRepository;

    public ResumoService(IPessoaRepository pessoaRepository, ITransacaoRepository transacaoRepository)
    {
        _pessoaRepository = pessoaRepository;
        _transacaoRepository = transacaoRepository;
    }

    public async Task<ResumoGeralDto> ObterResumoGeralAsync()
    {
        var pessoas = await _pessoaRepository.ListarAsync();
        var todasTransacoes = await _transacaoRepository.ListarAsync();

        var resumoPorPessoa = pessoas.Select(pessoa =>
        {
            var transacoesDaPessoa = todasTransacoes.Where(t => t.PessoaId == pessoa.Id).ToList();

            var totalReceitas = transacoesDaPessoa
                .Where(t => t.Tipo == "Receita")
                .Sum(t => t.Valor);

            var totalDespesas = transacoesDaPessoa
                .Where(t => t.Tipo == "Despesa")
                .Sum(t => t.Valor);

            return new ResumoPessoaDto
            {
                Id = pessoa.Id,
                Nome = pessoa.Nome,
                Idade = pessoa.Idade,
                TotalReceitas = totalReceitas,
                TotalDespesas = totalDespesas
            };
        }).ToList();

        return new ResumoGeralDto
        {
            Pessoas = resumoPorPessoa,
            TotalGeralReceitas = resumoPorPessoa.Sum(p => p.TotalReceitas),
            TotalGeralDespesas = resumoPorPessoa.Sum(p => p.TotalDespesas)
        };
    }
}
