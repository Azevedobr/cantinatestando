import { useNavigate } from 'react-router-dom';

function CardapioSimples() {
  const navigate = useNavigate();

  const produtos = [
    { id: 1, nome: 'Coxinha', preco: 5.00 },
    { id: 2, nome: 'Refrigerante', preco: 4.50 },
    { id: 3, nome: 'Pastel', preco: 6.00 }
  ];

  const adicionarAoCarrinho = (produto) => {
    alert(`${produto.nome} adicionado ao carrinho!`);
    navigate('/carrinho');
  };

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: '20px' }}>← Voltar</button>
      <h1>🍕 Cardápio</h1>
      <div style={{ display: 'grid', gap: '10px' }}>
        {produtos.map(produto => (
          <div key={produto.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
            <h3>{produto.nome}</h3>
            <p>R$ {produto.preco.toFixed(2)}</p>
            <button 
              onClick={() => adicionarAoCarrinho(produto)}
              style={{ padding: '8px 16px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}
            >
              🛒 Adicionar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CardapioSimples;