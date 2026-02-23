"use client"
import { useCryptoChart } from "@/src/context/CryptoChartContext";

export default function ChartStatus() {
    const { isError } = useCryptoChart();

    if (isError) {
        return (
            <div className="flex flex-col items-center justify-center h-[400px] border-2 border-dashed border-red-200 dark:border-red-900/30 rounded-xl bg-red-50 dark:bg-red-950/20 transition-all">
                <span className="text-4xl mb-2">⚠️</span>
                <p className="text-red-600 dark:text-red-400 font-medium">Error load data</p>
                <p className="text-red-400 dark:text-red-500 text-sm">Check connect and limits of API</p>
            </div>
        );
    }

    return null;
}