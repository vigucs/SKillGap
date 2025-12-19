/// <reference types="vite/client" />

interface Window {
    ipcRenderer: {
        invoke<T = unknown>(channel: string, ...args: unknown[]): Promise<T>;
        on(channel: string, listener: (event: unknown, ...args: unknown[]) => void): void;
        off(channel: string, listener: (...args: unknown[]) => void): void;
        send(channel: string, ...args: unknown[]): void;
    };
}
