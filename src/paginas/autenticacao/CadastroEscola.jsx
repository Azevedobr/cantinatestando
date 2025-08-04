import { useState } from "react";
import './AuthLayout.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { useNavigate, Link } from 'react-router-dom';
import InputMask from 'react-input-mask';
import axios from 'axios';
import EscolaService from '../../services/EscolaService';

function CadastroEscola() {
  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const [confirmaSenhaVisivel, setConfirmaSenhaVisivel] = useState(false);
  const [senha, setSenha] = useState('');
  const [confirmaSenha, setConfirmaSenha] = useState('');
  const [cep, setCep] = useState('');
  const [cnpj, setCnpj] = useState('');
  const [nomeInstituicao, setNomeInstituicao] = useState('');
  const [emailInstitucional, setEmailInstitucional] = useState('');
  const [endereco, setEndereco] = useState({
    logradouro: '',
    numero: '',
    bairro: '',
    cidade: '',
    uf: ''
  });
  const navigate = useNavigate();

  const mostrarSenha = () => setSenhaVisivel(!senhaVisivel);
  const mostrarConfirmaSenha = () => setConfirmaSenhaVisivel(!confirmaSenhaVisivel);

  const buscarCep = async (cep) => {
    try {
      const response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
      if (response.data.erro) {
        alert('CEP não encontrado');
        return;
      }
      setEndereco({
        ...endereco,
        logradouro: response.data.logradouro,
        bairro: response.data.bairro,
        cidade: response.data.localidade,
        uf: response.data.uf
      });
    } catch (error) {
      alert('Erro ao buscar CEP');
    }
  };

  const validarFormulario = async (e) => {
    e.preventDefault();
    if (senha !== confirmaSenha) {
      alert('As senhas não correspondem. Por favor, digite novamente.');
      return;
    }

    const novaEscola = {
      id: Date.now(),
      nome: nomeInstituicao,
      cnpj,
      email: emailInstitucional,
      senha,
      cep,
      endereco: {
        ...endereco,
        numero: endereco.numero
      }
    };

    const escolasSalvas = JSON.parse(localStorage.getItem('escolas')) || [];
    localStorage.setItem('escolas', JSON.stringify([...escolasSalvas, novaEscola]));
    localStorage.setItem('escola', JSON.stringify(novaEscola));
    
    alert('Escola cadastrada com sucesso!');
    navigate('/inicio-administrador');
  };

  return (
    <div className="auth-container">
      <Link to="/" className="back-button">← Voltar</Link>
      
      <div className="auth-left">
        <div className="auth-brand">
          <div className="auth-brand-icon">🏫</div>
          <h1>FinnEscola</h1>
          <p>Transforme sua cantina em digital</p>
        </div>
        
        <ul className="auth-features">
          <li>Gestão completa de vendas</li>
          <li>Relatórios detalhados</li>
          <li>Controle de estoque</li>
          <li>Suporte especializado</li>
        </ul>
      </div>
      
      <div className="auth-right">
        <div className="auth-card">
          <div className="auth-header">
            <h2>Cadastro institucional</h2>
            <p>Registre sua escola na plataforma</p>
          </div>

          <div className="auth-tabs">
            <button className="auth-tab" onClick={() => navigate('/cadastro-estudante')}>Estudante</button>
            <button className="auth-tab active">Escola</button>
          </div>

          <form onSubmit={validarFormulario}>
            <div className="form-group">
              <label>Nome da instituição</label>
              <div className="form-icon">🏫</div>
              <input
                type="text"
                className="form-input"
                placeholder="Nome completo da escola"
                value={nomeInstituicao}
                onChange={(e) => setNomeInstituicao(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>CNPJ</label>
              <div className="form-icon">🧾</div>
              <InputMask
                mask="99.999.999/9999-99"
                value={cnpj}
                onChange={(e) => setCnpj(e.target.value)}
              >
                {(inputProps) => (
                  <input
                    {...inputProps}
                    className="form-input"
                    placeholder="00.000.000/0000-00"
                    required
                  />
                )}
              </InputMask>
            </div>

            <div className="form-group">
              <label>Email institucional</label>
              <div className="form-icon">📧</div>
              <input
                type="email"
                className="form-input"
                placeholder="contato@escola.com"
                value={emailInstitucional}
                onChange={(e) => setEmailInstitucional(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>CEP</label>
              <div className="form-icon">📍</div>
              <InputMask
                mask="99999-999"
                value={cep}
                onBlur={(e) => buscarCep(e.target.value.replace(/-/g, ''))}
                onChange={(e) => setCep(e.target.value)}
              >
                {(inputProps) => (
                  <input
                    {...inputProps}
                    className="form-input"
                    placeholder="00000-000"
                    required
                  />
                )}
              </InputMask>
            </div>

            <div className="address-grid">
              <div className="form-group">
                <input
                  type="text"
                  className="form-input"
                  placeholder="Logradouro"
                  value={endereco.logradouro}
                  readOnly
                  style={{ backgroundColor: '#f8f9fa' }}
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  className="form-input"
                  placeholder="Número"
                  value={endereco.numero}
                  onChange={(e) => setEndereco({...endereco, numero: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="address-grid-full">
              <div className="form-group">
                <input
                  type="text"
                  className="form-input"
                  placeholder="Bairro"
                  value={endereco.bairro}
                  readOnly
                  style={{ backgroundColor: '#f8f9fa' }}
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  className="form-input"
                  placeholder="Cidade"
                  value={endereco.cidade}
                  readOnly
                  style={{ backgroundColor: '#f8f9fa' }}
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  className="form-input"
                  placeholder="UF"
                  value={endereco.uf}
                  readOnly
                  style={{ backgroundColor: '#f8f9fa' }}
                />
              </div>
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
              <input type="checkbox" id="terms-school" required />
              <label htmlFor="terms-school">Aceito os <Link to="#">Termos de Serviço</Link> e <Link to="#">Política de Privacidade</Link></label>
            </div>

            <button type="submit" className="auth-button">
              Cadastrar instituição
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

export default CadastroEscola;