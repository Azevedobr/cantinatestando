import { Link } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  return (
    <div className="landing-container">
      {/* Header */}
      <header className="landing-header">
        <div className="logo">
          <span className="logo-icon">🍔</span>
          <span className="logo-text">FinnFood</span>
        </div>
        <nav className="nav-links">
          <Link to="/login" className="nav-link">Entrar</Link>
          <Link to="/cadastro-estudante" className="nav-btn">Cadastrar</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Sua cantina escolar
            <span className="highlight"> digital</span>
          </h1>
          <p className="hero-subtitle">
            Peça seus lanches favoritos, pague com segurança e retire sem filas. 
            A revolução da cantina escolar chegou!
          </p>
          <div className="hero-buttons">
            <Link to="/cadastro-estudante" className="btn-primary">
              Começar Agora
              <span className="btn-icon">🚀</span>
            </Link>
            <Link to="/login" className="btn-secondary">
              Já tenho conta
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">
            <span className="card-icon">🍕</span>
            <span>Cardápio Digital</span>
          </div>
          <div className="floating-card card-2">
            <span className="card-icon">⚡</span>
            <span>Pedidos Rápidos</span>
          </div>
          <div className="floating-card card-3">
            <span className="card-icon">💳</span>
            <span>Pagamento Seguro</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Por que escolher o FinnFood?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Pedidos Rápidos</h3>
              <p>Faça seu pedido em segundos e retire no horário escolhido</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💳</div>
              <h3>Pagamento Seguro</h3>
              <p>Múltiplas formas de pagamento com total segurança</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Acesso Mobile</h3>
              <p>Use em qualquer dispositivo, a qualquer hora</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Sem Filas</h3>
              <p>Retire seu pedido sem esperar na fila da cantina</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Pedidos Realizados</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99%</div>
              <div className="stat-label">Satisfação</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Produtos</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Disponível</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container">
          <h2>Pronto para começar?</h2>
          <p>Junte-se a milhares de estudantes que já usam o FinnFood</p>
          <div className="cta-buttons">
            <Link to="/cadastro-estudante" className="btn-primary">
              Criar Conta Grátis
            </Link>
            <Link to="/cadastro-escola" className="btn-outline">
              Sou uma Escola
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <span className="logo-icon">🍔</span>
              <span className="logo-text">FinnFood</span>
            </div>
            <p>© 2024 FinnFood. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;