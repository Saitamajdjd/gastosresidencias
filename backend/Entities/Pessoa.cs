namespace GastosResidenciais.Entities;

public class Pessoa
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public int Idade { get; set; }

    // Relacionamento: uma pessoa possui muitas transações
    public List<Transacao> Transacoes { get; set; } = new();
}
