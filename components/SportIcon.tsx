interface SportIconProps {
    sport: 'ski' | 'surf' | 'skate' | 'climb' | 'air' | 'trek';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

export default function SportIcon({ sport, size = 'md', className = '' }: SportIconProps) {
    const sizeMap = {
        sm: 'text-base',
        md: 'text-2xl',
        lg: 'text-4xl'
    };

    const iconMap = {
        ski: '⛷️',
        surf: '🏄',
        skate: '🛹',
        climb: '🧗',
        air: '🪂',
        trek: '🥾'
    };

    return (
        <span className={`inline-block ${sizeMap[size]} ${className}`}>
            {iconMap[sport]}
        </span>
    );
}
