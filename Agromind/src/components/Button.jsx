import React from 'react';
import { cn } from './Card';

export function Button({ children, className = '', variant = 'primary', size = 'md', type = 'button', onClick, disabled, style }) {
    const sizeStyles = {
        sm: { padding: '0.4rem 1rem', fontSize: '0.85rem' },
        md: { padding: '0.7rem 1.6rem', fontSize: '0.95rem' },
        lg: { padding: '0.9rem 2.2rem', fontSize: '1.05rem' },
    };
    return (
        <button
            type={type}
            className={cn('btn', `btn-${variant}`, className)}
            onClick={onClick}
            disabled={disabled}
            style={{ ...sizeStyles[size], ...style }}
        >
            {children}
        </button>
    );
}
