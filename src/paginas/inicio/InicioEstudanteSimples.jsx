import { Link } from 'react-router-dom';

function InicioEstudanteSimples() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>🍽️ FinnFood - Início Estudante</h1>
      <nav style={{ marginBottom: '20px' }}>
        <Link to="/cardapio" style={{ marginRight: '10px', padding: '10px', backgroundColor: '#007bff', color: 'white', textDecoration: 'none' }}>
          🍕 Cardápio
        </Link>
        <Link to="/carrinho" style={{ marginRight: '10px', padding: '10px', backgroundColor: '#28a745', color: 'white', textDecoration: 'none' }}>
          🛒 Carrinho
        </Link>
        <Link to="/meus-pedidos" style={{ marginRight: '10px', padding: '10px', backgroundColor: '#ffc107', color: 'black', textDecoration: 'none' }}>
          📦 Meus Pedidos
        </Link>
        <Link to="/perfil" style={{ padding: '10px', backgroundColor: '#6c757d', color: 'white', textDecoration: 'none' }}>
          👤 Perfil
        </Link>
      </nav>
      <p>Bem-vindo à sua cantina digital favorita!</p>
    </div>
  );
}

export default InicioEstudanteSimples;