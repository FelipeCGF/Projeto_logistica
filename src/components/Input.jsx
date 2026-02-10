import React from 'react';

const Input = ({ label, error, className = '', ...props }) => {
    const containerStyle = {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.25rem',
        marginBottom: '1rem',
        width: '100%',
    };

    const labelStyle = {
        fontSize: '0.875rem',
        color: 'var(--text-secondary)',
        fontWeight: '500',
    };

    const inputStyle = {
        padding: '0.625rem',
        borderRadius: 'var(--radius-sm)',
        border: '1px solid var(--border-color)',
        backgroundColor: 'var(--bg-card)',
        color: 'var(--text-primary)',
        outline: 'none',
        fontSize: '0.875rem',
        transition: 'border-color 0.2s ease',
        width: '100%',
    };

    const focusStyle = (e) => {
        e.target.style.borderColor = 'var(--accent-primary)';
    };

    const blurStyle = (e) => {
        e.target.style.borderColor = 'var(--border-color)';
    };

    return (
        <div style={containerStyle} className={className}>
            {label && <label style={labelStyle}>{label}</label>}
            <input
                style={inputStyle}
                onFocus={focusStyle}
                onBlur={blurStyle}
                {...props}
            />
            {error && <span style={{ color: 'var(--accent-danger)', fontSize: '0.75rem' }}>{error}</span>}
        </div>
    );
};

export default Input;
