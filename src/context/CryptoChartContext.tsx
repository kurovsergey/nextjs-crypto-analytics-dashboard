"use client"
import React, {createContext, Dispatch, SetStateAction, useContext, useState} from 'react';
import { useCrypto } from '@/src/hooks/useCrypto';
import {ChartParams, ChartScale, DEFAULT_VALUES} from "@/src/config/params";

interface CryptoContextType {
    params: ChartParams;
    setParams: Dispatch<SetStateAction<ChartParams>>;
    scale: ChartScale;
    setScale: Dispatch<SetStateAction<ChartScale>>;
    data: any[] | undefined;
    isLoading: boolean;
    isError: boolean;
}

const CryptoContext = createContext<CryptoContextType | undefined>(undefined);

export function CryptoChartProvider({ children }: { children: React.ReactNode }) {
    const [params, setParams] = useState({
        coin: DEFAULT_VALUES.ASSERT,
        days: DEFAULT_VALUES.PERIOD
    });
    const [scale, setScale] = useState<ChartScale>(DEFAULT_VALUES.SCALE);

    const { data, isLoading, isError } = useCrypto(params.coin, params.days);

    return (
        <CryptoContext.Provider value={{ params, setParams, scale, setScale, data, isLoading, isError }}>
            {children}
        </CryptoContext.Provider>
    );
}

export const useCryptoChart = () => {
    const context = useContext(CryptoContext);
    if (!context) {
        throw new Error('useCryptoChart must be used within CryptoChartProvider');
    }
    return context;
};