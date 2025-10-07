import StarFill from '../../assets/Star/Star_fill.svg';
import Star from '../../assets/Star/Star.svg';

// Componente para la tarjeta de producto
const ProductCard = ({ product }) => {
    return (
        // Tarjeta de producto
        <div className="card">
            {product.popular && <div className="popular">Popular</div>}
            <img src={product.image} alt={product.name} />
             {/*Información del producto */}
            <div className="info">
                <span className="name">{product.name}</span>
                <div className="price-container">
                    <span className="price">${product.price.toFixed(2)}</span>
                    {product.soldOut && <div className="soldout">Sold Out</div>}
                </div>
            </div>
             {/*Calificación del producto */}
            <div className="rating">
                <img src={product.rating ? StarFill : Star} alt="star" />
                {product.rating ? (
                    <>
                        <span className="rating-value">{product.rating.toFixed(1)}</span>
                        <span className="votes">({product.votes} votes)</span>
                    </>
                ) : (
                    <span className="no-rating">No ratings</span>
                )}
            </div>
        </div>
    );
};

export default ProductCard;