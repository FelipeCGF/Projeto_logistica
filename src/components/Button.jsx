import React from 'react';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    ...props
}) => {
    const baseStyles = {
        padding: '0.5rem 1rem',
        borderRadius: 'var(--radius-sm)',
        fontWeight: '600',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.2s ease',
        fontSize: '0.875rem',
    };

    const variants = {
        primary: {
            backgroundColor: 'var(--accent-primary)',
            color: 'var(--bg-dark)',
        },
        secondary: {
            backgroundColor: 'transparent',
            border: '1px solid var(--border-color)',
            color: 'var(--text-primary)',
        },
        danger: {
            backgroundColor: 'var(--accent-danger)',
            color: '#fff',
        },
        success: {
            backgroundColor: 'var(--accent-success)',
            color: '#fff',
        }
    };

    const sizes = {
        sm: { padding: '0.25rem 0.5rem', fontSize: '0.75rem' },
        md: { padding: '0.5rem 1rem', fontSize: '0.875rem' },
        lg: { padding: '0.75rem 1.5rem', fontSize: '1rem' },
    };

    const style = {
        ...baseStyles,
        ...variants[variant],
        ...sizes[size],
        ...props.style,
    };

    // Merge classes for easier overrides/layouts if needed, though we use inline styles for core look
    // Ideally in a real app coupled with CSS modules or styled-components, but for Vanilla JS style:

    return (
        <button style={style} className={className} {...props}>
            {children}
        </button>
    );
};

export default Button;
