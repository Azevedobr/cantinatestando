import { useState } from "react";
import './AuthLayout.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { useNavigate, Link } from 'react-router-dom';
import UsuarioService from '../../services/UsuarioService';

function CadastroEstudante() {
  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const [confirmaSenhaVisivel, setConfirmaSenhaVisivel] = useState(false);
  const [senha, setSenha] = useState('');
  const [confirmaSenha, setConfirmaSenha] = useState('');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const mostrarSenha = () => setSenhaVisivel(!senhaVisivel);
  const mostrarConfirmaSenha = () => setConfirmaSenhaVisivel(!confirmaSenhaVisivel);

  const validarFormulario = async (e) => {
    e.preventDefault();
    if (senha !== confirmaSenha) {
      alert('As senhas não correspondem. Por favor, digite novamente.');
      return;
    }

    // Salvar no localStorage
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const novoUsuario = {
      id: Date.now(),
      nome,
      email,
      senha,
      tipo: 'estudante'
    };
    
    usuarios.push(novoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    
    alert('Usuário cadastrado com sucesso!');
    navigate('/login');
  };

  return (
    <div className="auth-container">
      <Link to="/" className="back-button">← Voltar</Link>
      
      <div className="auth-left">
        <div className="auth-brand">
          <div className="auth-brand-icon">🎓</div>
          <h1>Junte-se ao FinnFood</h1>
          <p>Sua jornada gastronômica começa aqui</p>
        </div>
        
        <ul className="auth-features">
          <li>Acesso a cardápios exclusivos</li>
          <li>Pedidos personalizados</li>
          <li>Histórico de compras</li>
          <li>Ofertas especiais para estudantes</li>
        </ul>
      </div>
      
      <div className="auth-right">
        <div className="auth-card">
          <div className="auth-header">
            <h2>Criar conta de estudante</h2>
            <p>Preencha seus dados para começar</p>
          </div>

          <div className="auth-tabs">
            <button className="auth-tab active">Estudante</button>
            <button className="auth-tab" onClick={() => navigate('/cadastro-escola')}>Escola</button>
          </div>

          <form onSubmit={validarFormulario}>
            <div className="form-group">
              <label>Nome completo</label>
              <div className="form-icon">👤</div>
              <input
                type="text"
                className="form-input"
                placeholder="Seu nome completo"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />
            </div>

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
                placeholder="Mínimo 6 caracteres"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
                minLength={6}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={mostrarSenha}
              >
                <FontAwesomeIcon icon={senhaVisivel ? faEyeSlash : faEye} />
              </button>
            </div>

            <div className="form-group has-label">
              <label>Confirmar senha</label>
              <div className="form-icon">🔒</div>
              <input
                type={confirmaSenhaVisivel ? "text" : "password"}
                className="form-input"
                placeholder="Digite a senha novamente"
                value={confirmaSenha}
                onChange={(e) => setConfirmaSenha(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={mostrarConfirmaSenha}
              >
                <FontAwesomeIcon icon={confirmaSenhaVisivel ? faEyeSlash : faEye} />
              </button>
            </div>

            <div className="checkbox-group">
              <input type="checkbox" id="terms" required />
              <label htmlFor="terms">Aceito os <Link to="#">Termos de Serviço</Link> e <Link to="#">Política de Privacidade</Link></label>
            </div>

            <button type="submit" className="auth-button">
              Criar minha conta
            </button>
          </form>

          <div className="auth-links">
            <p>Já tem uma conta? <Link to="/login">Fazer login</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CadastroEstudante;