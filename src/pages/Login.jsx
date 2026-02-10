import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { Package } from 'lucide-react';

const Login = () => {
    const [isRegister, setIsRegister] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (login(email, password)) {
            navigate('/dashboard');
        } else {
            setError('Credenciais inválidas');
        }
    };

    const containerStyle = {
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--bg-dark)',
        backgroundImage: 'radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%)',
    };

    const cardStyle = {
        width: '100%',
        maxWidth: '400px',
        padding: '2.5rem',
    };

    const headerStyle = {
        textAlign: 'center',
        marginBottom: '2rem',
    };

    const iconStyle = {
        color: 'var(--accent-primary)',
        marginBottom: '1rem',
    };

    return (
        <div style={containerStyle}>
            <Card style={cardStyle}>
                <div style={headerStyle}>
                    <Package size={48} style={iconStyle} />
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>LogiStock</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        {isRegister ? 'Crie sua conta' : 'Acesse o sistema'}
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    <Input
                        label="E-mail"
                        type="email"
                        placeholder="admin@logistock.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <Input
                        label="Senha"
                        type="password"
                        placeholder="••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && <div style={{ color: 'var(--accent-danger)', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</div>}

                    <Button type="submit" variant="primary" style={{ width: '100%', marginTop: '1rem' }}>
                        {isRegister ? 'Cadastrar' : 'Entrar'}
                    </Button>
                </form>

                <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>
                        {isRegister ? 'Já tem uma conta? ' : "Não tem uma conta? "}
                    </span>
                    <button
                        style={{ color: 'var(--accent-primary)', fontWeight: '600', background: 'none' }}
                        onClick={() => {
                            setIsRegister(!isRegister);
                            setError('');
                        }}
                    >
                        {isRegister ? 'Entrar' : 'Cadastre-se'}
                    </button>
                </div>
            </Card>
        </div>
    );
};

export default Login;
