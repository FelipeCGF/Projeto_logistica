import React, { createContext, useState, useContext, useEffect } from 'react';

const ProductContext = createContext();

export const useProducts = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [movements, setMovements] = useState([]);

    useEffect(() => {
        const storedProducts = localStorage.getItem('products');
        const storedMovements = localStorage.getItem('movements');

        if (storedProducts) {
            setProducts(JSON.parse(storedProducts));
        } else {
            // Seed initial data for demo
            const initialData = [
                { id: 1, name: 'Bomba Hidráulica', category: 'Peças de Reposição', quantity: 5, price: 1200.00, location: 'A-12', sku: 'BOM-001', barcode: '789123456001' },
                { id: 2, name: 'Luvas de Segurança (G)', category: 'EPI', quantity: 50, price: 15.50, location: 'B-04', sku: 'LUV-002', barcode: '789123456002' },
                { id: 3, name: 'Fita Industrial', category: 'Embalagem', quantity: 120, price: 4.25, location: 'C-01', sku: 'FIT-003', barcode: '789123456003' },
            ];
            setProducts(initialData);
            localStorage.setItem('products', JSON.stringify(initialData));
        }

        if (storedMovements) {
            setMovements(JSON.parse(storedMovements));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('products', JSON.stringify(products));
    }, [products]);

    useEffect(() => {
        localStorage.setItem('movements', JSON.stringify(movements));
    }, [movements]);

    const addProduct = (product) => {
        const newProduct = { ...product, id: Date.now() };
        setProducts([...products, newProduct]);
    };

    const updateProduct = (id, updatedProduct) => {
        setProducts(products.map(p => p.id === id ? { ...p, ...updatedProduct } : p));
    };

    const deleteProduct = (id) => {
        setProducts(products.filter(p => p.id !== id));
    };

    const registerMovement = (movement) => {
        // movement: { type: 'entry' | 'exit', productId, quantity, date, user, observation, destination }
        const newMovement = { ...movement, id: Date.now() };
        setMovements([newMovement, ...movements]);

        // Update Stock
        setProducts(prevProducts => prevProducts.map(p => {
            if (p.id === parseInt(movement.productId)) {
                const currentQty = parseInt(p.quantity || 0);
                const moveQty = parseInt(movement.quantity || 0);
                const newQty = movement.type === 'entry' ? currentQty + moveQty : currentQty - moveQty;
                return { ...p, quantity: newQty };
            }
            return p;
        }));
    };

    return (
        <ProductContext.Provider value={{ products, movements, addProduct, updateProduct, deleteProduct, registerMovement }}>
            {children}
        </ProductContext.Provider>
    );
};
