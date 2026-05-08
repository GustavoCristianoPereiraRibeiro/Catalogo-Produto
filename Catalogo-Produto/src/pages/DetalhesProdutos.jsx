import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import styles from '../Components/ListasProdutos.module.css';

function DetalhesProdutos() {
  const { id } = useParams();

  const [produto, setProduto] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((resposta) => {
        if (!resposta.ok) throw new Error('Produto não encontrado');
        return resposta.json();
      })
      .then((dados) => {
        if (!dados) throw new Error('Produto inexistente');
        setProduto(dados);
        setCarregando(false);
      })
      .catch(() => {
        setErro(true);
        setCarregando(false);
      });
  }, [id]);

  // 1. Telas de Carregamento e Erro usando .statusContainer
  if (carregando) {
    return (
      <div className={styles.statusContainer}>
        <h2>Buscando detalhes do produto {id}... 📦</h2>
      </div>
    );
  }

  if (erro || !produto) {
    return (
      <div className={styles.statusContainer}>
        <h2>Produto não encontrado! 🚫</h2>
        <Link to="/" className={styles.botaoVoltar}>Voltar para a loja</Link>
      </div>
    );
  }

  // 2. Renderização do produto utilizando as classes do CSS Module
  return (
    <div className={styles.container}>
      
      {/* Lado Esquerdo: Imagem */}
      <div className={styles.wrapperImagem}>
        <img 
          src={produto.image} 
          alt={produto.title} 
          className={styles.imagem} 
        />
      </div>

      {/* Lado Direito: Informações */}
      <div className={styles.info}>
        <p className={styles.categoria}>{produto.category}</p>
        <h1 className={styles.titulo}>{produto.title}</h1>
        <h2 className={styles.preco}>R$ {produto.price.toFixed(2)}</h2>
        <p className={styles.descricao}>{produto.description}</p>
        
        <div className={styles.avaliacao}>
          <span>⭐</span>
          <strong>Avaliação:</strong> {produto.rating?.rate} / 5 ({produto.rating?.count} avaliações)
        </div>

        <Link to="/" className={styles.botaoVoltar}>
          ⬅ Voltar para a Loja
        </Link>
      </div>

    </div>
  );
}

export default DetalhesProdutos;