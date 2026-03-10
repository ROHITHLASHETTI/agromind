import React from 'react';
import { cn } from './Card';
import { ShieldCheck, Brain, Link as LinkIcon, AlertCircle } from 'lucide-react';

const iconMap = {
    emerald: <ShieldCheck size={13} />,
    navy: <Brain size={13} />,
    blockchain: <LinkIcon size={13} />,
    warning: <AlertCircle size={13} />,
    purity: <ShieldCheck size={13} />,
    danger: <AlertCircle size={13} />,
};

export function Badge({ children, type = 'default', className = '', icon = true, style }) {
    return (
        <span className={cn('badge', `badge-${type}`, className)} style={style}>
            {icon && iconMap[type]}
            {children}
        </span>
    );
}
