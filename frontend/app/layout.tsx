import type { Metadata } from 'next';
import './globals.css';
import React from 'react';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
    title: 'Cana Weather - Monitoramento Agrícola',
    description: 'Previsão do tempo para produtores de cana-de-açúcar',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="pt-BR">
            <body className="bg-gradient-to-br from-green-50 via-blue-50 to-cyan-50 min-h-screen">
                <Toaster position="top-center" />
                {children}
            </body>
        </html>
    )
}