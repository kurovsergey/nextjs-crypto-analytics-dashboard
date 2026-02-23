export interface ChartParams {
    coin: string;
    days: number;
}

export const CHART_ASSETS = [
    { value: 'bitcoin', label: 'Bitcoin' },
    { value: 'ethereum', label: 'Ethereum' },
    { value: 'solana', label: 'Solana' },
    { value: 'cardano', label: 'Cardano' },
] as const;

export const CHART_PERIODS = [
    { value: '1', label: '24 Hours' },
    { value: '7', label: '7 Days' },
    { value: '30', label: '30 Days' },
    { value: '90', label: '90 Days' },
    { value: '365', label: '1 Year' },
] as const;

export const CHART_SCALES_LIST = [
    { value: 'linear', label: 'Linear' },
    { value: 'log', label: 'Log' },
] as const;

export const CHART_SCALES = {
    LINEAR: 'linear',
    LOG: 'log'
} as const;

export type ChartScale = typeof CHART_SCALES[keyof typeof CHART_SCALES];

export const DEFAULT_VALUES = {
    ASSERT: 'bitcoin',
    PERIOD: 30,
    SCALE: CHART_SCALES.LINEAR
} as const

