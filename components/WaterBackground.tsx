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

            {/* Caustics effect overlay - Liquid UI 2.0 */}
            <div className="absolute inset-[-50%] opacity-25 mix-blend-screen pointer-events-none"
                style={{
                    backgroundImage: `radial-gradient(circle at 30% 20%, white 0%, transparent 4%),
                                      radial-gradient(circle at 60% 50%, white 0%, transparent 6%),
                                      radial-gradient(circle at 20% 80%, white 0%, transparent 5%),
                                      radial-gradient(circle at 80% 90%, white 0%, transparent 4%)`,
                    filter: 'blur(30px)',
                    animation: 'caustics 25s ease-in-out infinite'
                }}>
            </div>

            {/* Subtle blue depth gradient */}
            <div className="absolute inset-0 bg-linear-to-b from-transparent via-blue-500/5 to-transparent"></div>
        </div>
    );
};

export default WaterBackground;
