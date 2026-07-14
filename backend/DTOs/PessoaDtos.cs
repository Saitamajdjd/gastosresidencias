using System.ComponentModel.DataAnnotations;

namespace GastosResidenciais.DTOs;

// Recebido no POST /api/pessoas
public class CriarPessoaRequest
{
    [Required(ErrorMessage = "Nome é obrigatório.")]
    [MaxLength(100, ErrorMessage = "Nome pode ter no máximo 100 caracteres.")]
    public string Nome { get; set; } = string.Empty;

    [Range(0, 150, ErrorMessage = "Idade deve estar entre 0 e 150.")]
    public int Idade { get; set; }
}

// Retornado nas respostas sobre pessoas
public class PessoaResponse
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public int Idade { get; set; }
}
