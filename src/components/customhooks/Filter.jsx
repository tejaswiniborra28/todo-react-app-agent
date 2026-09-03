import React, { useState, useEffect, useMemo } from 'react';

const Filter = () => {
    const [search, setSearch] = useState("");
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const response = await fetch('https://dummyjson.com/products');
                if (!response.ok) throw new Error('Failed to fetch products');
                const data = await response.json();
                setProducts(data.products || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
        return () => {console.log("unmounted")}
    }, []);

    const searchResult = useMemo(() => {
        if (!search.trim()) return products;
        return products.filter((product) => 
            product.title.toLowerCase().includes(search.toLowerCase())
        );
    }, [search, products])


    const updateSearch = (e) => {
        setSearch(e.target.value);
    };

    if (loading) return <div>Loading products...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <>
            <input 
                type="text" 
                placeholder="Search products..." 
                onChange={updateSearch} 
                value={search} 
            />
            <ul>
                {searchResult.length > 0 ? (
                    searchResult.map((product) => (
                        <li key={product.id}>{product.title}</li>
                    ))
                ) : (
                    <li>No products found</li>
                )}
            </ul>
        </>
    );

}

export default Filter;