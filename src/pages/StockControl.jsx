import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import Card from '../components/Card';
import { PieChart, AlertTriangle, CheckCircle } from 'lucide-react';

const StockControl = () => {
    const { products } = useProducts();
    const [searchTerm, setSearchTerm] = useState('');

    const lowStockThreshold = 10;
    const lowStockCount = products.filter(p => p.quantity < lowStockThreshold).length;
    const totalItems = products.reduce((acc, curr) => acc + parseInt(curr.quantity || 0), 0);

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.sku && p.sku.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const tableHeaderStyle = {
        textAlign: 'left',
        padding: '1rem',
        borderBottom: '1px solid var(--border-color)',
        color: 'var(--text-secondary)',
        fontWeight: '600',
        fontSize: '0.875rem',
    };

    const tableCellStyle = {
        padding: '1rem',
        borderBottom: '1px solid var(--border-color)',
        color: 'var(--text-primary)',
    };

    return (
        <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <PieChart size={32} color="var(--accent-primary)" />
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Controle de Estoque</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Visão geral do inventário e alertas.</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <Card>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ padding: '0.75rem', borderRadius: '50%', backgroundColor: 'rgba(59, 130, 246, 0.1)' }}>
                            <CheckCircle size={24} color="var(--accent-primary)" />
                        </div>
                        <div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total de Itens em Estoque</p>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{totalItems}</h2>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ padding: '0.75rem', borderRadius: '50%', backgroundColor: 'rgba(239, 68, 68, 0.1)' }}>
                            <AlertTriangle size={24} color="var(--accent-danger)" />
                        </div>
                        <div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Itens com Estoque Baixo</p>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: lowStockCount > 0 ? 'var(--accent-danger)' : 'var(--text-primary)' }}>
                                {lowStockCount}
                            </h2>
                        </div>
                    </div>
                </Card>
            </div>

            <Card style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                    <input
                        type="text"
                        placeholder="Filtrar produtos..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            padding: '0.5rem',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--border-color)',
                            backgroundColor: 'var(--bg-dark)',
                            color: 'var(--text-primary)',
                            width: '100%',
                            maxWidth: '300px',
                            outline: 'none'
                        }}
                    />
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr>
                                <th style={tableHeaderStyle}>SKU</th>
                                <th style={tableHeaderStyle}>Produto</th>
                                <th style={tableHeaderStyle}>Categoria</th>
                                <th style={tableHeaderStyle}>Local</th>
                                <th style={tableHeaderStyle}>Qtd Atual</th>
                                <th style={tableHeaderStyle}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredProducts.length > 0 ? (
                                filteredProducts.map((product) => {
                                    const isLowStock = product.quantity < lowStockThreshold;
                                    return (
                                        <tr key={product.id}>
                                            <td style={tableCellStyle}><small style={{ color: 'var(--text-secondary)' }}>{product.sku || '-'}</small></td>
                                            <td style={tableCellStyle}>{product.name}</td>
                                            <td style={tableCellStyle}>{product.category}</td>
                                            <td style={tableCellStyle}>{product.location}</td>
                                            <td style={tableCellStyle}>
                                                <span style={{ fontWeight: 'bold' }}>{product.quantity}</span>
                                            </td>
                                            <td style={tableCellStyle}>
                                                <span style={{
                                                    padding: '0.25rem 0.75rem',
                                                    borderRadius: '999px',
                                                    fontSize: '0.75rem',
                                                    fontWeight: '600',
                                                    backgroundColor: isLowStock ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                                                    color: isLowStock ? 'var(--accent-danger)' : 'var(--accent-success)',
                                                }}>
                                                    {isLowStock ? 'Baixo' : 'Normal'}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="6" style={{ ...tableCellStyle, textAlign: 'center', padding: '3rem' }}>
                                        Nenhum produto encontrado.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default StockControl;
