import { Routes, Route } from "react-router-dom";
import LandingPage from "./paginas/LandingPage";
import App from "./App";
import Login from "./paginas/autenticacao/Login";
import EsqueceuSenha from "./paginas/autenticacao/EsqueceuSenha";
import CadastroEstudante from "./paginas/autenticacao/CadastroEstudante";
import CadastroEscola from "./paginas/autenticacao/CadastroEscola";
import InicioEstudante from "./paginas/inicio/InicioEstudante";
import InicioAdministrador from "./paginas/inicio/InicioAdministrador";
import Cardapio from "./paginas/estudante/Cardapio";
import Carrinho from "./paginas/estudante/Carrinho";
import Perfil from "./paginas/estudante/Perfil";
import MeusPedidos from "./paginas/pedidos/MeusPedidos";
import Produtos from "./paginas/administrador/Produtos";
import HistoricoVendas from "./paginas/administrador/HistoricoVendas";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/cadastro-app" element={<App />} />
      <Route path="/login" element={<Login />} />
      <Route path="/esqueceu-senha" element={<EsqueceuSenha />} />
      <Route path="/cadastro-estudante" element={<CadastroEstudante />} />
      <Route path="/cadastro-escola" element={<CadastroEscola />} />
      <Route path="/inicio-estudante" element={<InicioEstudante />} />
      <Route path="/inicio-administrador" element={<InicioAdministrador />} />
      <Route path="/cardapio" element={<Cardapio />} />
      <Route path="/carrinho" element={<Carrinho />} />
      <Route path="/perfil" element={<Perfil />} />
      <Route path="/meus-pedidos" element={<MeusPedidos />} />
      <Route path="/produtos" element={<Produtos />} />
      <Route path="/historico-vendas" element={<HistoricoVendas />} />
    </Routes>
  )
}

export default AppRoutes;

