import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { ArrowUpCircle, Save } from 'lucide-react';

const StockExit = () => {
    const { products, registerMovement } = useProducts();
    const { user } = useAuth();
    const [productId, setProductId] = useState('');
    const [quantity, setQuantity] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [destination, setDestination] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        if (!productId || !quantity || !date) {
            setError('Preencha todos os campos obrigatórios.');
            return;
        }

        const product = products.find(p => p.id === parseInt(productId));
        if (!product) {
            setError('Produto não encontrado.');
            return;
        }

        if (parseInt(quantity) > product.quantity) {
            setError(`Quantidade insuficiente em estoque. Disponível: ${product.quantity}`);
            return;
        }

        registerMovement({
            type: 'exit',
            productId: parseInt(productId),
            quantity: parseInt(quantity),
            date,
            userId: user ? user.email : 'unknown',
            destination
        });

        setMessage('Saída registrada com sucesso!');
        setProductId('');
        setQuantity('');
        setDestination('');
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <ArrowUpCircle size={32} color="var(--accent-danger)" />
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Saída de Produtos</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Registre a saída de mercadorias do estoque.</p>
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

                    <Input
                        label="Destino / Pedido"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="Ex: Setor de Produção, Pedido #123"
                    />

                    {error && (
                        <div style={{
                            padding: '1rem',
                            marginTop: '1rem',
                            marginBottom: '1rem',
                            borderRadius: 'var(--radius-sm)',
                            backgroundColor: 'rgba(239, 68, 68, 0.1)',
                            color: 'var(--accent-danger)',
                            border: '1px solid var(--accent-danger)',
                            textAlign: 'center'
                        }}>
                            {error}
                        </div>
                    )}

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

                    <Button type="submit" variant="danger" style={{ width: '100%', marginTop: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                        <Save size={18} />
                        Registrar Saída
                    </Button>
                </form>
            </Card>
        </div>
    );
};

export default StockExit;
