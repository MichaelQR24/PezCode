import React from 'react';

interface WaveSeparatorProps {
    position: 'top' | 'bottom';
    className?: string;
    color?: string;
}

const WaveSeparator = ({ position, className = '', color = '#f8fafc' }: WaveSeparatorProps) => {
    return (
        <div className={`w-full overflow-hidden leading-[0] ${position === 'bottom' ? 'rotate-180' : ''} ${className}`}>
            <svg
                viewBox="0 0 1200 120"
                preserveAspectRatio="none"
                className="relative block w-[200%] h-[80px] animate-wave"
                style={{ fill: color }}
            >
                <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5,73.84-4.36,147.54,16.88,218.2,52.38,57.18,28.73,114,51.87,175.7,46.12,65.65-6.13,124.77-40.48,187-57.5,60.16-16.45,123.33-14.71,184.3,6.26V0Z" opacity=".5"></path>
                <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"></path>
            </svg>
        </div>
    );
};

export default WaveSeparator;
