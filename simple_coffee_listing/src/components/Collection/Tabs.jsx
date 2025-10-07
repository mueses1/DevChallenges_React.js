// Componente para las pestañas de filtrado
const Tabs = ({ tab, setTab }) => {
    return (
        //section de tabs
        <div className="tabs">
            {/*Tab para todos los productos */} 
            <div
                className={`tab ${tab === 'All Products' ? 'selected' : ''}`}
                onClick={() => setTab('All Products')}
            >
                All Products
            </div>
            {/*Tab para productos populares */} 
            <div
                className={`tab ${tab === 'Available Now' ? 'selected' : ''}`}
                onClick={() => setTab('Available Now')}
            >
                Available Now
            </div>
        </div>
    );
};

export default Tabs;