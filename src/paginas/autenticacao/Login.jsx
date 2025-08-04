import { useState } from 'react';
import './AuthLayout.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { useNavigate, Link } from 'react-router-dom';
import UsuarioService from '../../services/UsuarioService';

function Login() {
  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const [senha, setSenha] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const mostrarSenha = () => setSenhaVisivel(!senhaVisivel);

  const validarFormulario = async (e) => {
    e.preventDefault();
    if (!email || !senha) {
      alert('Por favor, preencha ambos os campos!');
      return;
    }
    
    // Criar usuário temporário e fazer login direto
    const usuarioTemp = {
      id: Date.now(),
      nome: email.split('@')[0],
      email: email,
      senha: senha,
      tipo: 'estudante'
    };
    
    localStorage.setItem('usuarioLogado', JSON.stringify(usuarioTemp));
    navigate('/inicio-estudante');
  };

  return (
    <div className="auth-container">
      <Link to="/" className="back-button">← Voltar</Link>
      
      <div className="auth-left">
        <div className="auth-brand">
          <div className="auth-brand-icon">🍔</div>
          <h1>FinnFood</h1>
          <p>Sua cantina digital</p>
        </div>
        
        <ul className="auth-features">
          <li>Pedidos rápidos e sem fila</li>
          <li>Pagamento seguro e prático</li>
          <li>Cardápio sempre atualizado</li>
          <li>Histórico completo de pedidos</li>
        </ul>
      </div>
      
      <div className="auth-right">
        <div className="auth-card">
          <div className="auth-header">
            <h2>Entrar na sua conta</h2>
            <p>Acesse sua cantina digital</p>
          </div>

          <form onSubmit={validarFormulario}>
            <div className="form-group">
              <label>Email</label>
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

            <div className="form-group has-label">
              <label>Senha</label>
              <div className="form-icon">🔒</div>
              <input
                type={senhaVisivel ? "text" : "password"}
                className="form-input"
                placeholder="Sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={mostrarSenha}
              >
                <FontAwesomeIcon icon={senhaVisivel ? faEyeSlash : faEye} />
              </button>
            </div>

            <div className="checkbox-group">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Lembrar de mim</label>
            </div>

            <button type="submit" className="auth-button">
              Entrar na conta
            </button>
          </form>

          <div className="auth-links">
            <p><Link to="/esqueceu-senha">Esqueceu sua senha?</Link></p>
            <p>Não tem conta? <Link to="/cadastro-estudante">Criar conta</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;