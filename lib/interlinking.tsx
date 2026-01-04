import React from 'react';
import Link from 'next/link';

const glossaryTerms = [
    'pH', 'Nitratos', 'Nitritos', 'Amoniaco', 'Ciclado',
    'Acondicionador', 'Sustrato', 'Taninos', 'Artemia',
    'Alevín', 'Biotopo', 'Cardumen', 'Hardscape', 'Infusorios',
    'Ósmosis Inversa', 'Gonopodio', 'Laberinto', 'Vejiga Natatoria'
];

/**
 * Utility to automatically wrap glossary terms in a Link component.
 * Case-insensitive matching, but preserves original case in output.
 */
export function applyInterlinking(text: string): React.ReactNode {
    if (!text) return text;

    // Create a regex that matches any of the terms as discrete words
    // Sort terms by length descending to match longer phrases first (e.g. "Ósmosis Inversa" before "Ósmosis")
    const sortedTerms = [...glossaryTerms].sort((a, b) => b.length - a.length);
    const regex = new RegExp(`\\b(${sortedTerms.map(t => escapeRegExp(t)).join('|')})\\b`, 'gi');

    const parts = text.split(regex);
    if (parts.length === 1) return text;

    return (
        <>
            {parts.map((part, i) => {
                // If the part matches one of our glossary terms
                if (sortedTerms.some(term => term.toLowerCase() === part.toLowerCase())) {
                    return (
                        <Link
                            key={i}
                            href={`/glosario?search=${part.toLowerCase()}`}
                            className="text-blue-600 font-bold hover:underline decoration-blue-300 underline-offset-4"
                        >
                            {part}
                        </Link>
                    );
                }
                return part;
            })}
        </>
    );
}

function escapeRegExp(string: string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
