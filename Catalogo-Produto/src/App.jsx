import { BrowserRouter, Routes, Route} from 'react-router-dom';
import ListasProdutos from './Components/ListasProdutos';
import DetalhesProdutos from './pages/DetalhesProdutos';

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: '20px', fontFamily: 'system-ui, sans-serif' }}>
        <Routes>
          {/* Rota da vitrine */}
          <Route path="/" element={<ListasProdutos />} />
          
          {/* Rota dinâmica para os detalhes do produto */}
          <Route path="/produtos/:id" element={<DetalhesProdutos />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
