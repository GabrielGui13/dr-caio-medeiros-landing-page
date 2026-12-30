/*
 * Modo de teste (BOOKING_PROVIDER=mock): mesma grade e mesmas regras da agenda real
 * (config/schedule.ts), com o dia de hoje de verdade e sem horários ocupados inventados.
 * O que for agendado no teste fica ocupado enquanto o servidor estiver rodando.
 */

/** Latência simulada (ms) para mostrar o estado "Carregando" */
export const MOCK_LATENCY = { availability: 350, slots: 350, coverage: 600, booking: 1200 } as const;

export const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Consultas marcadas no modo de teste (só em memória). Fica em globalThis porque a Server Action e
 * a rota /api/availability carregam cópias separadas deste módulo e precisam ver a mesma lista.
 */
const store = globalThis as typeof globalThis & { __mockBooked?: { start: Date; end: Date }[] };
export const mockBooked = (store.__mockBooked ??= []);
