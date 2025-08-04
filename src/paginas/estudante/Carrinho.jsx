import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Carrinho.css';
import PedidoService from '../../services/PedidoService';
import CarrinhoService from '../../services/CarrinhoService';
import UsuarioService from '../../services/UsuarioService';

const Carrinho = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [pagamento, setPagamento] = useState('');

  useEffect(() => {
    if (location.state?.novoItem) {
      adicionarItem(location.state.novoItem);
    }
  }, [location.state]);

  useEffect(() => {
    const subtotal = items.reduce((acc, item) => acc + item.preco * item.quantidade, 0);
    setTotal(subtotal);
  }, [items]);

  const adicionarItem = (novoItem) => {
    setItems((prevItems) => {
      const itemExistente = prevItems.find(item => item.nome === novoItem.nome);
      if (itemExistente) {
        return prevItems.map(item =>
          item.nome === novoItem.nome
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      } else {
        return [...prevItems, novoItem];
      }
    });
  };

  const handleIncrementar = (id) => {
    setItems(items.map(item => item.id === id ? { ...item, quantidade: item.quantidade + 1 } : item));
  };

  const handleDecrementar = (id) => {
    setItems(items.map(item =>
      item.id === id && item.quantidade > 1
        ? { ...item, quantidade: item.quantidade - 1 }
        : item
    ));
  };

  const handleRemover = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handlePagamentoChange = (e) => {
    setPagamento(e.target.value);
  };

  const handlePagar = () => {
    if (!pagamento || items.length === 0) return;
    
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    const nomeCliente = usuarioLogado ? usuarioLogado.nome : 'Cliente';
  
    const novoPedido = {
      id: Date.now(),
      precoTotal: total,
      produtos: items.map((item) => ({
        nome: item.nome,
        quantidade: item.quantidade,
        preco: item.preco
      })),
      nomeCliente,
      formaPagamento: pagamento,
      status: 'pendente',
      data: new Date().toISOString()
    };
  
    // Salvar no localStorage
    const pedidosExistentes = JSON.parse(localStorage.getItem('pedidos')) || [];
    pedidosExistentes.push(novoPedido);
    localStorage.setItem('pedidos', JSON.stringify(pedidosExistentes));
    console.log('Pedido salvo:', novoPedido);
    
    // Limpar carrinho
    setItems([]);
    
    alert('Pedido realizado com sucesso!');
    navigate('/meus-pedidos');
  };

  return (
    <div className="neo-cart">
      <div className="neo-bg">
        <div className="grid-pattern"></div>
        <div className="floating-orbs">
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="orb orb-3"></div>
        </div>
      </div>
      
      <div className="neo-container">
        <header className="neo-header">
          <button className="neo-back" onClick={() => window.history.back()}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
            </svg>
          </button>
          <div className="neo-title">
            <h1>Carrinho</h1>
            <span className="item-count">{items.length}</span>
          </div>
        </header>

        {items.length === 0 ? (
          <div className="neo-empty">
            <div className="empty-icon">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 4V2C7 1.45 7.45 1 8 1H16C16.55 1 17 1.45 17 2V4H20C20.55 4 21 4.45 21 5S20.55 6 20 6H19V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V6H4C3.45 6 3 5.55 3 5S3.45 4 4 4H7ZM9 3V4H15V3H9ZM7 6V19H17V6H7Z"/>
              </svg>
            </div>
            <h2>Carrinho Vazio</h2>
            <p>Adicione alguns itens para começar</p>
            <button className="neo-btn-primary" onClick={() => navigate('/cardapio')}>
              Ver Cardápio
            </button>
          </div>
        ) : (
          <div className="neo-content">
            <div className="neo-items">
              {items.map((item) => (
                <div className="neo-item" key={item.id}>
                  <div className="item-visual">
                    <div className="item-avatar">
                      {item.imagem ? (
                        <img src={item.imagem} alt={item.nome} />
                      ) : (
                        <div className="avatar-placeholder">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V21C3 22.11 3.89 23 5 23H19C20.11 23 21 22.11 21 21V9Z"/>
                          </svg>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="item-info">
                    <h3>{item.nome}</h3>
                    <p className="item-unit-price">R$ {item.preco.toFixed(2)}</p>
                  </div>
                  
                  <div className="item-controls">
                    <div className="qty-control">
                      <button className="qty-btn" onClick={() => handleDecrementar(item.id)}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19 13H5v-2h14v2z"/>
                        </svg>
                      </button>
                      <span className="qty-value">{item.quantidade}</span>
                      <button className="qty-btn" onClick={() => handleIncrementar(item.id)}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                        </svg>
                      </button>
                    </div>
                    
                    <div className="item-price">
                      R$ {(item.preco * item.quantidade).toFixed(2)}
                    </div>
                    
                    <button className="remove-btn" onClick={() => handleRemover(item.id)}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="neo-summary">
              <div className="summary-total">
                <div className="total-line">
                  <span>Subtotal</span>
                  <span>R$ {total.toFixed(2)}</span>
                </div>
                <div className="total-line final">
                  <span>Total</span>
                  <span>R$ {total.toFixed(2)}</span>
                </div>
              </div>

              <div className="payment-methods">
                <h4>Forma de Pagamento</h4>
                <div className="payment-options">
                  {[
                    { value: 'pix', label: 'PIX', icon: '⚡' },
                    { value: 'cartao', label: 'Cartão', icon: '💳' },
                    { value: 'dinheiro', label: 'Dinheiro', icon: '💵' }
                  ].map((method) => (
                    <label key={method.value} className={`payment-option ${pagamento === method.value ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="pagamento"
                        value={method.value}
                        onChange={handlePagamentoChange}
                        hidden
                      />
                      <div className="option-content">
                        <span className="option-icon">{method.icon}</span>
                        <span>{method.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <button className="neo-checkout" disabled={!pagamento} onClick={handlePagar}>
                <span>Finalizar Pedido</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z"/>
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Carrinho;