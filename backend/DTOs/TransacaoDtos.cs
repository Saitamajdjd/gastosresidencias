using System.ComponentModel.DataAnnotations;

namespace GastosResidenciais.DTOs;

// Recebido no POST /api/transacoes
public class CriarTransacaoRequest
{
    [Required(ErrorMessage = "Descrição é obrigatória.")]
    [MaxLength(200, ErrorMessage = "Descrição pode ter no máximo 200 caracteres.")]
    public string Descricao { get; set; } = string.Empty;

    [Range(0.01, double.MaxValue, ErrorMessage = "Valor deve ser maior que zero.")]
    public decimal Valor { get; set; }

    [Required(ErrorMessage = "Tipo é obrigatório.")]
    public string Tipo { get; set; } = string.Empty;

    [Range(1, int.MaxValue, ErrorMessage = "PessoaId inválido.")]
    public int PessoaId { get; set; }
}

// Retornado nas respostas sobre transações
public class TransacaoResponse
{
    public int Id { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public decimal Valor { get; set; }
    public string Tipo { get; set; } = string.Empty;
    public int PessoaId { get; set; }
    public string NomePessoa { get; set; } = string.Empty;
}
