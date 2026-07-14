namespace GastosResidenciais.Entities;

public class Transacao
{
    public int Id { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public decimal Valor { get; set; }

    // "Receita" ou "Despesa"
    public string Tipo { get; set; } = string.Empty;

    public int PessoaId { get; set; }

    // Relacionamento: uma transação pertence a uma pessoa
    public Pessoa Pessoa { get; set; } = null!;
}
