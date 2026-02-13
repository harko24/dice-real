import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
        VitePWA({
            registerType: 'autoUpdate',
            devOptions: {
                enabled: true
            },
            includeAssets: ['dice.png', 'icon.png'],

            manifest: {
                name: 'Dice Za Katan',
                short_name: 'Dice',
                description: 'Catan dice hehe',
                theme_color: '#0e7490',
                background_color: '#0e7490',
                display: 'standalone',
                orientation: 'portrait',
                scope: '/',
                start_url: '/',

                icons: [
                    {
                        src: '/icon-192x192.png',
                        sizes: '192x192',
                        type: 'image/png'
                    },
                    {
                        src: '/icon-512x512.png',
                        sizes: '512x512',
                        type: 'image/png'
                    }
                ]
            }
        })
    ]
});
