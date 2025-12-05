import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';


export default defineConfig({
plugins: [react()],
// Explicitly allow .jsx entries; Vite handles .jsx by default but this documents intent.
});