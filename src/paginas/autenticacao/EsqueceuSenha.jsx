import { useState } from 'react';
import './AuthLayout.css';
import { useNavigate, Link } from 'react-router-dom';

function EsqueceuSenha() {
  const [email, setEmail] = useState('');
  const [enviado, setEnviado] = useState(false);
  const navigate = useNavigate();

  const enviarRecuperacao = (e) => {
    e.preventDefault();
    if (!email) {
      alert('Por favor, insira seu email.');
      return;
    }

    setEnviado(true);
    setTimeout(() => {
      navigate('/login');
    }, 3000);
  };

  return (
    <div className="auth-container">
      <Link to="/login" className="back-button">← Voltar ao Login</Link>
      
      <div className="auth-left">
        <div className="auth-brand">
          <div className="auth-brand-icon">🔒</div>
          <h1>Recuperar Senha</h1>
          <p>Não se preocupe, isso acontece!</p>
        </div>
        
        <ul className="auth-features">
          <li>Processo rápido e seguro</li>
          <li>Link enviado por email</li>
          <li>Validade de 24 horas</li>
          <li>Suporte sempre disponível</li>
        </ul>
      </div>
      
      <div className="auth-right">
        <div className="auth-card">
          {!enviado ? (
            <>
              <div className="auth-header">
                <h2>Esqueceu sua senha?</h2>
                <p>Digite seu email para receber as instruções</p>
              </div>

              <form onSubmit={enviarRecuperacao}>
                <div className="form-group">
                  <label>Email cadastrado</label>
                  <div className="form-icon">📧</div>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="auth-button">
                  Enviar instruções
                </button>
              </form>
            </>
          ) : (
            <div className="success-message">
              <h3>📧 Email enviado!</h3>
              <p>Verifique sua caixa de entrada e spam. Redirecionando para o login...</p>
            </div>
          )}

          <div className="auth-links">
            <p>Lembrou da senha? <Link to="/login">Fazer login</Link></p>
            <p>Não tem conta? <Link to="/cadastro-estudante">Criar conta</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EsqueceuSenha;