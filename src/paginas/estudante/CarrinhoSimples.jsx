import { useNavigate } from 'react-router-dom';

function CarrinhoSimples() {
  const navigate = useNavigate();

  const finalizarCompra = () => {
    alert('Pedido realizado com sucesso!');
    navigate('/meus-pedidos');
  };

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: '20px' }}>← Voltar</button>
      <h1>🛒 Carrinho</h1>
      <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <h3>Coxinha</h3>
        <p>Quantidade: 1</p>
        <p>Preço: R$ 5,00</p>
      </div>
      <div style={{ marginBottom: '20px' }}>
        <h3>Forma de pagamento:</h3>
        <label style={{ display: 'block', margin: '5px 0' }}>
          <input type="radio" name="pagamento" value="dinheiro" /> 💵 Dinheiro
        </label>
        <label style={{ display: 'block', margin: '5px 0' }}>
          <input type="radio" name="pagamento" value="cartao" /> 💳 Cartão
        </label>
        <label style={{ display: 'block', margin: '5px 0' }}>
          <input type="radio" name="pagamento" value="pix" /> 📱 Pix
        </label>
      </div>
      <button 
        onClick={finalizarCompra}
        style={{ width: '100%', padding: '15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', fontSize: '16px' }}
      >
        Finalizar Compra
      </button>
    </div>
  );
}

export default CarrinhoSimples;