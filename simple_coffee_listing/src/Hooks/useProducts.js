import { useState, useEffect } from 'react';

// Custom hook para manejar productos y filtrado
export const useProducts = () => {
    const [products, setProducts] = useState([]);
    const [tab, setTab] = useState('All Products');
    const [filteredProducts, setFilteredProducts] = useState([]);

    // useEffect para simular carga de datos (puede ser un fetch real a una API)
    useEffect(() => {
        // Datos estáticos (simulando API)
        const data = [
            {
                name: 'Cappuccino',
                price: 5.20,
                rating: 4.7,        
                votes: 65,
                popular: true,
                soldOut: false,
                image: 'https://a.files.bbci.co.uk/worldservice/live/assets/images/2015/09/06/150906142439_capuchino_cafe_historia_624x351_getty.jpg',
            },
            {
                name: 'House Coffee',
                price: 3.50,
                rating: 4.85,
                votes: 14,
                popular: true,
                soldOut: false,
                image: 'https://herviewfromhome.com/wp-content/uploads/2015/10/IMG_4202-e1443800133503.jpg',
            },
            {
                name: 'Espresso',
                price: 2.50,
                rating: 4.9,
                votes: 5,
                popular: false,
                soldOut: false,
                image: 'https://twochimpscoffee.com/wp-content/uploads/2023/01/perfect-crema-2-scaled.jpg',
            },
            {
                name: 'Coffee Latte',
                price: 4.60,
                rating: 5.0,
                votes: 23,
                popular: false,
                soldOut: false,
                image: 'https://coffeehow.co/wp-content/uploads/2023/02/11.jpg',
            },
            {
                name: 'Chocolate Coffee',
                price: 4.00,
                rating: 4.6,
                votes: 122,
                popular: false,
                soldOut: true,
                image: 'https://fancifuleats.com/wp-content/uploads/2022/09/dark-chocolate-mocha-3-1.jpg',
            },
            {
                name: 'Valentine Special',
                price: 5.50,
                rating: null,
                votes: 0,
                popular: false,
                soldOut: false,
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdIeTXCarjPftyVoY0jY9CEvEwAPoxWb8Ys5-2267cB4SH7gSEfmGN0jcUAX6fywwpnfM&usqp=CAU',
            },
        ];
        setProducts(data);
        setFilteredProducts(data); // Inicializa con todos
    }, []);

    // useEffect para filtrar basado en tab
    useEffect(() => {
        if (tab === 'All Products') {
            setFilteredProducts(products);
        } else {
            setFilteredProducts(products.filter((p) => !p.soldOut));
        }
    }, [tab, products]);

    return { filteredProducts, tab, setTab };
};