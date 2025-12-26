'use client';

import React, { useEffect, useState } from 'react';

const WaterBackground = () => {
    const [elements, setElements] = useState<{ id: number, type: 'fish' | 'bubble', left: string, top: string, delay: string, duration: string, size: string }[]>([]);

    useEffect(() => {
        const newElements = Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            type: 'bubble' as 'fish' | 'bubble',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            delay: `${Math.random() * 5}s`,
            duration: `${5 + Math.random() * 5}s`,
            size: `${5 + Math.random() * 20}px`,
        }));
        setElements(newElements);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1] opacity-50">
            {elements.map((el) => (
                <div
                    key={el.id}
                    className="absolute animate-float"
                    style={{
                        left: el.left,
                        top: el.top,
                        animationDelay: el.delay,
                        animationDuration: el.duration,
                    }}
                >
                    <div
                        className="rounded-full bg-blue-300/30 border border-white/20 blur-[1px]"
                        style={{ width: el.size, height: el.size }}
                    />
                </div>
            ))}

            {/* Caustics effect overlay */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/water.png')] opacity-10 mix-blend-overlay"></div>
        </div>
    );
};

export default WaterBackground;
