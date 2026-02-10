import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Modal from '../components/Modal';
import { Plus, Edit, Trash2, Search } from 'lucide-react';

const Products = () => {
    const { products, addProduct, updateProduct, deleteProduct } = useProducts();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentProduct, setCurrentProduct] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        sku: '',
        barcode: '',
        category: '',
        quantity: '',
        price: '',
        location: ''
    });

    const handleOpenModal = (product = null) => {
        if (product) {
            setCurrentProduct(product);
            setFormData(product);
        } else {
            setCurrentProduct(null);
            setFormData({ name: '', sku: '', barcode: '', category: '', quantity: '', price: '', location: '' });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setCurrentProduct(null);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (currentProduct) {
            updateProduct(currentProduct.id, formData);
        } else {
            addProduct(formData);
        }
        handleCloseModal();
    };

    const handleDelete = (id) => {
        if (window.confirm('Tem certeza que deseja excluir este produto?')) {
            deleteProduct(id);
        }
    };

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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Produtos</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Gerencie seus itens de estoque.</p>
                </div>
                <Button onClick={() => handleOpenModal()}>
                    <Plus size={18} style={{ marginRight: '0.5rem' }} />
                    Adicionar
                </Button>
            </div>

            <Card style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ position: 'relative', maxWidth: '300px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                        <input
                            type="text"
                            placeholder="Buscar por nome, SKU ou categoria..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                padding: '0.5rem 0.5rem 0.5rem 2.5rem',
                                borderRadius: 'var(--radius-sm)',
                                border: '1px solid var(--border-color)',
                                backgroundColor: 'var(--bg-dark)',
                                color: 'var(--text-primary)',
                                width: '100%',
                                outline: 'none'
                            }}
                        />
                    </div>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr>
                                <th style={tableHeaderStyle}>SKU</th>
                                <th style={tableHeaderStyle}>Nome</th>
                                <th style={tableHeaderStyle}>Categoria</th>
                                <th style={tableHeaderStyle}>Local</th>
                                <th style={tableHeaderStyle}>Qtd</th>
                                <th style={tableHeaderStyle}>Preço</th>
                                <th style={tableHeaderStyle}>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredProducts.length > 0 ? (
                                filteredProducts.map((product) => (
                                    <tr key={product.id}>
                                        <td style={tableCellStyle}><small style={{ color: 'var(--text-secondary)' }}>{product.sku || '-'}</small></td>
                                        <td style={tableCellStyle}>
                                            <div>{product.name}</div>
                                            {product.barcode && <small style={{ color: 'var(--text-secondary)' }}>EAN: {product.barcode}</small>}
                                        </td>
                                        <td style={tableCellStyle}>{product.category}</td>
                                        <td style={tableCellStyle}>{product.location}</td>
                                        <td style={tableCellStyle}>
                                            <span style={{
                                                color: product.quantity < 10 ? 'var(--accent-danger)' : 'inherit',
                                                fontWeight: product.quantity < 10 ? 'bold' : 'normal'
                                            }}>
                                                {product.quantity}
                                            </span>
                                        </td>
                                        <td style={tableCellStyle}>R$ {parseFloat(product.price).toFixed(2)}</td>
                                        <td style={tableCellStyle}>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <Button size="sm" variant="secondary" onClick={() => handleOpenModal(product)} title="Editar">
                                                    <Edit size={16} />
                                                </Button>
                                                <Button size="sm" variant="danger" onClick={() => handleDelete(product.id)} title="Excluir">
                                                    <Trash2 size={16} />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" style={{ ...tableCellStyle, textAlign: 'center', padding: '3rem' }}>
                                        Nenhum produto encontrado.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={currentProduct ? 'Editar Produto' : 'Novo Produto'}
            >
                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <Input
                            label="Código / SKU"
                            value={formData.sku}
                            onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                            placeholder="PROD-001"
                        />
                        <Input
                            label="Código de Barras"
                            value={formData.barcode}
                            onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                            placeholder="EAN-13"
                        />
                    </div>
                    <Input
                        label="Nome do Produto"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                    />
                    <Input
                        label="Categoria"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        required
                    />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <Input
                            label="Quantidade Inicial"
                            type="number"
                            value={formData.quantity}
                            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                            required
                            disabled={!!currentProduct} // Disable quantity edit on update, use Entry/Exit instead
                        />
                        <Input
                            label="Preço (R$)"
                            type="number"
                            step="0.01"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            required
                        />
                    </div>
                    <Input
                        label="Localização"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="ex: A-12"
                    />

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem' }}>
                        <Button type="button" variant="secondary" onClick={handleCloseModal}>Cancelar</Button>
                        <Button type="submit">{currentProduct ? 'Atualizar' : 'Criar'}</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Products;
