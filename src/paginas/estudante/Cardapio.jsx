import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Cardapio.css';
import ProdutoService from '../../services/ProdutoService';
import CarrinhoService from '../../services/CarrinhoService';
import UsuarioService from '../../services/UsuarioService';

const categorias = [
  'Todos',
  'Sorvete',
  'Bebida',
  'Salgadinhos',
  'Bolachas',
  'Doces',
  'Promoção'
];

const Cardapio = () => {
  const navigate = useNavigate();
  const [produtos, setProdutos] = useState([]);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('Todos');

  useEffect(() => {
    const produtosSalvos = JSON.parse(localStorage.getItem('produtos')) || [];
    console.log('Produtos carregados do localStorage:', produtosSalvos);
    setProdutos(produtosSalvos);
  }, []);

  const handleAdicionar = (produto) => {
    const produtoFormatado = {
      id: Date.now(),
      nome: produto.nome,
      preco: Number(produto.preco),
      quantidade: 1,
      peso: produto.pesoOuVolume || `${produto.peso}${produto.unidade || ''}`,
      imagem: produto.imagem,
    };
    
    navigate('/carrinho', { state: { novoItem: produtoFormatado } });
  };

  const produtosFiltrados = categoriaSelecionada === 'Todos'
    ? produtos
    : produtos.filter(p => p.categoria === categoriaSelecionada);

  return (
    <div className="food-menu-container">
      <div className="food-menu-background">
        <div className="food-menu-bubbles"></div>
        <div className="food-menu-stripes"></div>
      </div>
      
      <div className="food-menu-header">
        <button className="food-back-button" onClick={() => navigate(-1)}>
          <span className="back-arrow">←</span>
          <span>Voltar</span>
        </button>
        
        <div className="food-menu-title">
          <span className="menu-emoji">🍽️</span>
          <h1>Nossas Delícias</h1>
          <p>Sabores que conquistam corações</p>
          <div className="title-decoration"></div>
        </div>
      </div>

      <div className="food-categories-section">
        <div className="categories-wrapper">
          {categorias.map(cat => {
            const categoryIcons = {
              'Todos': '🍽️',
              'Sorvete': '🍦',
              'Bebida': '🥤',
              'Salgadinhos': '🥨',
              'Bolachas': '🍪',
              'Doces': '🍭',
              'Promoção': '🔥'
            };
            
            return (
              <button
                key={cat}
                className={`food-category-btn ${categoriaSelecionada === cat ? 'active' : ''}`}
                onClick={() => setCategoriaSelecionada(cat)}
              >
                <span className="category-icon">{categoryIcons[cat]}</span>
                <span className="category-label">{cat}</span>
                <div className="category-glow"></div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="food-products-section">
        {produtosFiltrados.length === 0 ? (
          <div className="food-empty-state">
            <span className="empty-icon">🔍</span>
            <h3>Nenhum produto encontrado</h3>
            <p>Tente selecionar outra categoria</p>
          </div>
        ) : (
          <div className="food-products-grid">
            {produtosFiltrados.map((produto) => (
              <div className="food-product-card" key={produto.id}>
                <div className="product-image-wrapper">
                  {produto.imagem ? (
                    <img 
                      src={produto.imagem} 
                      alt={produto.nome} 
                      className="product-image"
                      loading="lazy"
                    />
                  ) : (
                    <div className="product-placeholder">
                      <span className="placeholder-icon">🍔</span>
                    </div>
                  )}
                  <div className="image-overlay"></div>
                  <div className="category-tag">{produto.categoria}</div>
                </div>
                
                <div className="product-content">
                  <div className="product-header">
                    <h3 className="product-name">{produto.nome}</h3>
                    <div className="product-rating">
                      <span className="stars">⭐⭐⭐⭐⭐</span>
                    </div>
                  </div>
                  
                  {produto.descricao && (
                    <p className="product-description">{produto.descricao}</p>
                  )}
                  
                  <div className="product-details">
                    {(produto.peso || produto.pesoOuVolume) && (
                      <div className="detail-item">
                        <span className="detail-icon">⚖️</span>
                        <span>{produto.pesoOuVolume || `${produto.peso}${produto.unidade || ''}`}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="product-footer">
                    <div className="price-section">
                      <span className="price-label">Preço</span>
                      <span className="product-price">
                        {Number(produto.preco).toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL'
                        })}
                      </span>
                    </div>
                    
                    <button 
                      className="food-add-btn"
                      onClick={() => handleAdicionar(produto)}
                    >
                      <span className="btn-content">
                        <span className="btn-icon">🛒</span>
                        <span>Adicionar</span>
                      </span>
                      <div className="btn-shimmer"></div>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Cardapio;