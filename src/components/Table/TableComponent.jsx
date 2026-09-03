import React, { useState, useEffect } from 'react';
import './TableComponent.css';

const TableComponent = () => {
    const [products, setProducts] = useState([]);
    const [originalProducts, setoriginalProducts] = useState([])
    const [sortingDetails, setSortingDetails] = useState({
        direction: null,
        key: null
    })
    const fetchProducts = async () => {
        const res = await fetch("https://dummyjson.com/products")
        const data = await res.json()
        setProducts(data.products);
        setoriginalProducts(data.products)
    }
    useEffect(() => {
        fetchProducts();
    }, [])

    const removeProduct = (e) => {
        console.log(e, "target");
        const fileteredProducts = products.filter((product) => product.id !== Number(e.target.id))
        console.log(fileteredProducts)
        setProducts(fileteredProducts)
    }

    const getSortIndicator = (column) => {
        if (sortingDetails.key !== column) return "";
        if (sortingDetails.direction === "asc") return " ↑";
        if (sortingDetails.direction === "desc") return " ↓";
        return "";
    };

    const handleSort = (column) => {
        let sortDirection = "asc";
        
        // Toggle sorting direction if clicking the same column
        if (column === sortingDetails.key) {
            if (sortingDetails.direction === "asc") {
                sortDirection = "desc";
            } else if (sortingDetails.direction === "desc") {
                sortDirection = null; // Reset to original
            }
        }

        setSortingDetails({ key: column, direction: sortDirection });
        
        // Reset to original if no sorting
        if (sortDirection === null) {
            setProducts([...originalProducts]);
            return;
        }

        // Create a new sorted array (don't mutate)
        const sortedProducts = [...products].sort((a, b) => {
            const aValue = a[column];
            const bValue = b[column];

            // Handle string sorting
            if (typeof aValue === 'string') {
                return sortDirection === "asc"
                    ? aValue.localeCompare(bValue)
                    : bValue.localeCompare(aValue);
            }
            
            // Handle number sorting
            return sortDirection === "asc"
                ? aValue - bValue
                : bValue - aValue;
        });

        setProducts(sortedProducts);
    }

    return <>
        <table className="product-table">
            <thead>
                <tr>
                    <th onClick={()=>handleSort("title")} style={{ cursor: 'pointer' }}>
                        Title{getSortIndicator("title")}
                    </th>
                    <th onClick={()=>handleSort("category")} style={{ cursor: 'pointer' }}>
                        Category{getSortIndicator("category")}
                    </th>
                    <th onClick={()=>handleSort("price")} style={{ cursor: 'pointer' }}>
                        Price{getSortIndicator("price")}
                    </th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {products.length > 0 && products.map((product) => <tr key={product.id}>
                    <td>{product.title}</td>
                    <td>{product.category}</td>
                    <td>{product.price}</td>
                    <td><button id={product.id} onClick={removeProduct}>delete</button></td>
                </tr>
                )}
            </tbody>
        </table>
    </>
}


export default TableComponent;