import './CardJogos.css'

function CardJogos({ capa, titulo, genero, preco, onSale }) {
    return (
        <div className="card-jogo">
            <div className="card-jogo__imagem-container">
                <img src={capa} alt={titulo} className="card-jogo__capa" />
                
                {/* BADGE DE PROMOÇÃO - Aparece apenas se onSale for true */}
                {onSale && (
                    <span className="card-jogo__badge-promocao">
                         PROMOÇÃO
                    </span>
                )}
            </div>
            
            <div className="card-jogo__info">
                <h3 className="card-jogo__titulo">{titulo}</h3>
                <p className="card-jogo__genero">{genero}</p>
                
                {/* Preço com cor diferente se estiver em promoção */}
                <p className={`card-jogo__preco ${onSale ? 'card-jogo__preco--promocao' : ''}`}>
                    R$ {preco.toFixed(2)}
                </p>
                
           </div>
        </div>
    )
}

export default CardJogos