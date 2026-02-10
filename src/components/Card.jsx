import React from 'react';

const Card = ({ children, title, className = '', ...props }) => {
    const cardStyle = {
        backgroundColor: 'var(--bg-card)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-color)',
        padding: '1.5rem',
        height: '100%',
        ...props.style
    };

    const titleStyle = {
        fontSize: '1.125rem',
        fontWeight: '600',
        color: 'var(--text-primary)',
        marginBottom: '1rem',
    };

    return (
        <div style={cardStyle} className={className} {...props}>
            {title && <h3 style={titleStyle}>{title}</h3>}
            {children}
        </div>
    );
};

export default Card;
