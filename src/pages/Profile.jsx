import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { User, Save } from 'lucide-react';

const Profile = () => {
    const { user, updateProfile } = useAuth();
    const [name, setName] = useState('');
    const [surname, setSurname] = useState('');
    const [cpf, setCpf] = useState('');
    const [cellphone, setCellphone] = useState('');
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState(''); // 'success' or 'error'

    useEffect(() => {
        if (user) {
            setName(user.name || '');
            setSurname(user.surname || '');
            setCpf(user.cpf || '');
            setCellphone(user.cellphone || '');
        }
    }, [user]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage('');

        const success = updateProfile({
            name,
            surname,
            cpf,
            cellphone
        });

        if (success) {
            setMessage('Perfil atualizado com sucesso!');
            setMessageType('success');
            setTimeout(() => setMessage(''), 3000);
        } else {
            setMessage('Erro ao atualizar perfil.');
            setMessageType('error');
        }
    };

    const headerStyle = {
        marginBottom: '2rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        color: 'var(--text-primary)',
    };

    const formGridStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem',
    };

    return (
        <div>
            <div style={headerStyle}>
                <User size={32} color="var(--accent-primary)" />
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Meu Perfil</h1>
            </div>

            <Card>
                <form onSubmit={handleSubmit}>
                    <div style={formGridStyle}>
                        <Input
                            label="E-mail"
                            value={user?.email || ''}
                            readOnly
                            disabled
                            style={{ opacity: 0.7 }}
                        />
                        <Input
                            label="Nome"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Seu nome"
                        />
                        <Input
                            label="Sobrenome"
                            value={surname}
                            onChange={(e) => setSurname(e.target.value)}
                            placeholder="Seu sobrenome"
                        />
                        <Input
                            label="CPF"
                            value={cpf}
                            onChange={(e) => setCpf(e.target.value)}
                            placeholder="000.000.000-00"
                        />
                        <Input
                            label="Celular"
                            value={cellphone}
                            onChange={(e) => setCellphone(e.target.value)}
                            placeholder="(00) 00000-0000"
                        />
                    </div>

                    {message && (
                        <div style={{
                            padding: '1rem',
                            borderRadius: 'var(--radius-sm)',
                            marginBottom: '1rem',
                            backgroundColor: messageType === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                            color: messageType === 'success' ? 'var(--accent-success)' : 'var(--accent-danger)',
                            border: `1px solid ${messageType === 'success' ? 'var(--accent-success)' : 'var(--accent-danger)'}`
                        }}>
                            {message}
                        </div>
                    )}

                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <Button type="submit" variant="primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Save size={18} />
                            Salvar Alterações
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default Profile;
