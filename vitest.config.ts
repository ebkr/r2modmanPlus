import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    resolve: {
        alias: {
            '@r2': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
});
