import React from 'react';

export function cn(...inputs) {
    return inputs.filter(Boolean).join(' ');
}

export function Card({ children, className = '', hover = false, onClick, style }) {
    return (
        <div
            className={cn('glass-card', className)}
            onClick={onClick}
            style={style}
        >
            {children}
        </div>
    );
}

export function CardHeader({ children, className = '' }) {
    return (
        <div className={cn('card-header', className)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            {children}
        </div>
    );
}

export function CardTitle({ children, className = '' }) {
    return (
        <h3 className={cn('card-title', className)} style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--slate)', margin: 0 }}>
            {children}
        </h3>
    );
}

export function CardContent({ children, className = '', style }) {
    return (
        <div className={className} style={style}>
            {children}
        </div>
    );
}
