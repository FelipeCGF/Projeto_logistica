import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import Card from '../components/Card';
import { History, ArrowDownCircle, ArrowUpCircle } from 'lucide-react';

const Movements = () => {
    const { movements, products } = useProducts();
    const [filterType, setFilterType] = useState('all'); // all, entry, exit

    const getProductName = (id) => {
        const product = products.find(p => p.id === id);
        return product ? product.name : 'Produto Removido';
    };

    const filteredMovements = movements.filter(m => {
        if (filterType === 'all') return true;
        return m.type === filterType;
    });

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
                <History size={32} color="var(--accent-primary)" />
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Movimentações</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Histórico de entradas e saídas.</p>
                </div>
            </div>

            <Card style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)', display: 'flex', gap: '1rem' }}>
                    <button
                        onClick={() => setFilterType('all')}
                        style={{
                            padding: '0.5rem 1rem',
                            borderRadius: 'var(--radius-sm)',
                            border: 'none',
                            backgroundColor: filterType === 'all' ? 'var(--accent-primary)' : 'transparent',
                            color: filterType === 'all' ? 'var(--bg-dark)' : 'var(--text-secondary)',
                            fontWeight: filterType === 'all' ? '600' : '400',
                            cursor: 'pointer'
                        }}
                    >
                        Todas
                    </button>
                    <button
                        onClick={() => setFilterType('entry')}
                        style={{
                            padding: '0.5rem 1rem',
                            borderRadius: 'var(--radius-sm)',
                            border: 'none',
                            backgroundColor: filterType === 'entry' ? 'var(--accent-success)' : 'transparent',
                            color: filterType === 'entry' ? 'white' : 'var(--text-secondary)',
                            fontWeight: filterType === 'entry' ? '600' : '400',
                            cursor: 'pointer'
                        }}
                    >
                        Entradas
                    </button>
                    <button
                        onClick={() => setFilterType('exit')}
                        style={{
                            padding: '0.5rem 1rem',
                            borderRadius: 'var(--radius-sm)',
                            border: 'none',
                            backgroundColor: filterType === 'exit' ? 'var(--accent-danger)' : 'transparent',
                            color: filterType === 'exit' ? 'white' : 'var(--text-secondary)',
                            fontWeight: filterType === 'exit' ? '600' : '400',
                            cursor: 'pointer'
                        }}
                    >
                        Saídas
                    </button>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr>
                                <th style={tableHeaderStyle}>Tipo</th>
                                <th style={tableHeaderStyle}>Data</th>
                                <th style={tableHeaderStyle}>Produto</th>
                                <th style={tableHeaderStyle}>Qtd</th>
                                <th style={tableHeaderStyle}>Responsável</th>
                                <th style={tableHeaderStyle}>Obs/Destino</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredMovements.length > 0 ? (
                                filteredMovements.map((move) => (
                                    <tr key={move.id}>
                                        <td style={tableCellStyle}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                {move.type === 'entry' ? (
                                                    <ArrowDownCircle size={16} color="var(--accent-success)" />
                                                ) : (
                                                    <ArrowUpCircle size={16} color="var(--accent-danger)" />
                                                )}
                                                <span style={{
                                                    color: move.type === 'entry' ? 'var(--accent-success)' : 'var(--accent-danger)',
                                                    fontWeight: '600'
                                                }}>
                                                    {move.type === 'entry' ? 'Entrada' : 'Saída'}
                                                </span>
                                            </div>
                                        </td>
                                        <td style={tableCellStyle}>{move.date.split('-').reverse().join('/')}</td>
                                        <td style={tableCellStyle}>{getProductName(move.productId)}</td>
                                        <td style={tableCellStyle}>
                                            <span style={{ fontWeight: 'bold' }}>{move.quantity}</span>
                                        </td>
                                        <td style={tableCellStyle}>{move.userId}</td>
                                        <td style={tableCellStyle}>
                                            <small style={{ color: 'var(--text-secondary)' }}>
                                                {move.type === 'entry' ? move.observation : move.destination}
                                            </small>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" style={{ ...tableCellStyle, textAlign: 'center', padding: '3rem' }}>
                                        Nenhuma movimentação encontrada.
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

export default Movements;
