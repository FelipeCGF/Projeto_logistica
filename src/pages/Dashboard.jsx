import React from 'react';
import { useProducts } from '../context/ProductContext';
import Card from '../components/Card';
import { Package, AlertTriangle, TrendingUp } from 'lucide-react';

const Dashboard = () => {
    const { products } = useProducts();

    const totalProducts = products.reduce((acc, curr) => acc + (parseInt(curr.quantity) || 0), 0);
    const totalValue = products.reduce((acc, curr) => acc + ((parseFloat(curr.price) || 0) * (parseInt(curr.quantity) || 0)), 0);
    const lowStockItems = products.filter(p => p.quantity < 10).length;

    const stats = [
        {
            title: 'Inventário Total',
            value: totalProducts,
            icon: Package,
            color: 'var(--accent-primary)',
            detail: `${products.length} Itens Únicos`
        },
        {
            title: 'Valor Total',
            value: `R$ ${totalValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
            icon: TrendingUp,
            color: 'var(--accent-success)',
            detail: 'Valor Estimado'
        },
        {
            title: 'Alertas de Estoque',
            value: lowStockItems,
            icon: AlertTriangle,
            color: 'var(--accent-danger)',
            detail: 'Itens abaixo de 10 unid.'
        },
    ];

    const gridStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem',
    };

    const statCardContentStyle = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    };

    const statValueStyle = {
        fontSize: '2rem',
        fontWeight: 'bold',
        color: 'var(--text-primary)',
        margin: '0.5rem 0',
    };

    const welcomeStyle = {
        marginBottom: '2rem',
    };

    return (
        <div>
            <div style={welcomeStyle}>
                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Visão Geral</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Bem-vindo ao sistema de gestão de estoque.</p>
            </div>

            <div style={gridStyle}>
                {stats.map((stat, index) => (
                    <Card key={index} title={stat.title}>
                        <div style={statCardContentStyle}>
                            <div>
                                <div style={statValueStyle}>{stat.value}</div>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{stat.detail}</div>
                            </div>
                            <div style={{
                                backgroundColor: `${stat.color}20`,
                                padding: '1rem',
                                borderRadius: '50%',
                                color: stat.color
                            }}>
                                <stat.icon size={32} />
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Recent Activity or Quick Actions could go here */}
            <div style={{ marginTop: '2rem' }}>
                <Card title="Ações Rápidas">
                    <p style={{ color: 'var(--text-secondary)' }}>Vá para a página de Produtos para gerenciar o estoque.</p>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
