import CardJogos from './components/CardJogos/CardJogos'
import './App.css'
import imagem67 from './assets/IMGS/67.png' 
import imagemMINE from './assets/IMGS/minecraft.png' 
import imagemBrito from './assets/IMGS/AU.png'
import imagemHK from './assets/IMGS/HK.png'

function App() {
    return (
        <div className="App">
            {/* MENU */}
            <nav className="menu">
                <div className="menu-logo"> GameStore</div>
                <div className="menu-links">
                    <a href="#">Início</a>
                    <a href="#">Jogos</a>
                    <a href="#">Promoções</a>
                    <a href="#">Contato</a>
                </div>
            </nav>

            {/* HEADER BLACK DEALS */}
            <header className="cabecalho-header">
                <h1> Preços imperdíveis</h1>
            </header>

            {/* CONTAINER DOS CARDS */}
            <div className="cards-container">
                {/* Jogos em promoção (têm a badge no próprio card) */}
                <CardJogos 
                    capa={imagem67}
                    titulo="legão Vingadores"
                    genero="Aventura"
                    preco={67.67}
                    onSale={true}
                />
                <CardJogos 
                    capa={imagemHK}
                    titulo="Cavaleiro Vazio"
                    genero="Ação/RPG"
                    preco={106.99}
                    onSale={true}
                />

                
                {/* Jogos sem promoção */}
                <CardJogos 
                    capa={imagemMINE}
                    titulo="Artesão de minas"
                    genero="Criatividade"
                    preco={120.20}
                    onSale={false}
                />
                <CardJogos 
                    capa={imagemBrito}
                    titulo="Entre em nós"
                    genero="Quebra-cabeça"
                    preco={2.20}
                    onSale={false}
                />

            </div>

            {/* BOTÃO VER MAIS */}
            <div className="ver-mais">
                <button>VER MAIS →</button>
            </div>

            {/* FOOTER */}
            <footer className="footer">
                <p>© 2024 GameStore - Todos os direitos reservados</p>
                <div className="footer-links">
                    <a href="#">Sobre</a>
                    <a href="#">Termos</a>
                    <a href="#">Privacidade</a>
                </div>
            </footer>
        </div>
    )
}

export default App