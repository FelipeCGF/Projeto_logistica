import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { ArrowDownCircle, Save } from 'lucide-react';

const StockEntry = () => {
    const { products, registerMovement } = useProducts();
    const { user } = useAuth();
    const [productId, setProductId] = useState('');
    const [quantity, setQuantity] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [observation, setObservation] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!productId || !quantity || !date) {
            setMessage('Preencha todos os campos obrigatórios.');
            return;
        }

        registerMovement({
            type: 'entry',
            productId: parseInt(productId),
            quantity: parseInt(quantity),
            date,
            userId: user ? user.email : 'unknown',
            observation
        });

        setMessage('Entrada registrada com sucesso!');
        setProductId('');
        setQuantity('');
        setObservation('');
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <ArrowDownCircle size={32} color="var(--accent-success)" />
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Entrada de Produtos</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Registre a chegada de mercadorias no estoque.</p>
                </div>
            </div>

            <Card style={{ maxWidth: '600px' }}>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Produto *</label>
                        <select
                            value={productId}
                            onChange={(e) => setProductId(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-sm)',
                                border: '1px solid var(--border-color)',
                                backgroundColor: 'var(--bg-dark)',
                                color: 'var(--text-primary)',
                                outline: 'none'
                            }}
                            required
                        >
                            <option value="">Selecione um produto</option>
                            {products.map(p => (
                                <option key={p.id} value={p.id}>{p.name} (Saldo: {p.quantity})</option>
                            ))}
                        </select>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <Input
                            label="Quantidade *"
                            type="number"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            min="1"
                            required
                        />
                        <Input
                            label="Data *"
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Responsável</label>
                        <input
                            type="text"
                            value={user ? (user.name || user.email) : 'Usuário não logado'}
                            disabled
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-sm)',
                                border: '1px solid var(--border-color)',
                                backgroundColor: 'rgba(255,255,255,0.05)',
                                color: 'var(--text-secondary)',
                                cursor: 'not-allowed'
                            }}
                        />
                    </div>

                    <Input
                        label="Observação"
                        value={observation}
                        onChange={(e) => setObservation(e.target.value)}
                        placeholder="Nota fiscal, fornecedor, etc."
                    />

                    {message && (
                        <div style={{
                            padding: '1rem',
                            marginTop: '1rem',
                            marginBottom: '1rem',
                            borderRadius: 'var(--radius-sm)',
                            backgroundColor: 'rgba(16, 185, 129, 0.1)',
                            color: 'var(--accent-success)',
                            border: '1px solid var(--accent-success)',
                            textAlign: 'center'
                        }}>
                            {message}
                        </div>
                    )}

                    <Button type="submit" variant="primary" style={{ width: '100%', marginTop: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                        <Save size={18} />
                        Registrar Entrada
                    </Button>
                </form>
            </Card>
        </div>
    );
};

export default StockEntry;
