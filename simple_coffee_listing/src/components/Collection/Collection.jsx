import { useProducts } from '../../Hooks/useProducts.js';
import Tabs from './Tabs.jsx';
import ProductCard from './ProductCard.jsx';

const Collection = () => {
    const { filteredProducts, tab, setTab } = useProducts();

    return (
        <div className="collection">
            
            <img src="/vector.svg" alt="Decoración" className="vector-bg" />
            {/* Titulos y Descripcion*/}
            <h1 className="title">Our Collection</h1>
            <p className="desc">
                Introducing our Coffee Collection, a selection of unique coffees<br />
                from different roast types and origins, expertly roasted in small<br />
                batches and shipped fresh weekly.
            </p>
            {/*Tabs de filtrado */}
            <Tabs tab={tab} setTab={setTab} />
            <div className="grid">
                {filteredProducts.map((product, index) => (
                    <ProductCard key={index} product={product} />
                ))}
            </div>
        </div>
    );
};

export default Collection;