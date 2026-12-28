// Replaced at build time by vite.config.ts
declare const __CAPACITOR__: boolean;

// open-props ships plain CSS for these entry points, so TypeScript needs
// ambient declarations for the side-effect imports in +layout.svelte.
declare module 'open-props/style';
declare module 'open-props/normalize';
declare module 'open-props/colors-hsl';
