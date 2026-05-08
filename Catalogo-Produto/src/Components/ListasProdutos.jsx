import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './ListasProdutos.module.css';

function ListaProdutos() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((resposta) => resposta.json())
      .then((dados) => {
        setProdutos(dados);
        setCarregando(false);
      });
  }, []);

  // 1. Tela de carregamento centralizada via CSS
  if (carregando) {
    return <div className={styles.loading}>Carregando lista de produtos... ⏳</div>;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.titulo}>Nossa Loja Virtual 🛍️</h1>

      {/* 2. Grid de produtos (Vitrine) */}
      <div className={styles.grid}>
        {produtos.map((produto) => (
          <div key={produto.id} className={styles.card}>
            
            {/* Imagem do Produto */}
            <img 
              src={produto.image} 
              alt={produto.title} 
              className={styles.imagem} 
            />

            {/* Título com limite de 2 linhas */}
            <h3 className={styles.nomeProduto}>
              {produto.title}
            </h3>

            {/* Preço formatado */}
            <p className={styles.preco}>
              R$ {produto.price.toFixed(2)}
            </p>

            {/* Botão de Ver Detalhes */}
            <Link to={`/produtos/${produto.id}`} className={styles.botao}>
              Ver Detalhes
            </Link>
            
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListaProdutos;