"use client"

import { useCryptoChart } from "@/src/context/CryptoChartContext";
import {CHART_ASSETS, CHART_PERIODS, ChartParams} from "@/src/config/params";

export default function ChartControls() {
    const { params, setParams } = useCryptoChart();

    if (!params) {
        return null;
    }

    const handleChange = (key: keyof ChartParams, value: string) => {
        const formattedValue = key === 'days' ? Number(value) : value;

        setParams({
            ...params,
            [key]: formattedValue
        });
    };

    return (
        <div className="flex flex-wrap items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">

            <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400 ml-1">Asset</label>
                <select
                    value={params.coin}
                    onChange={(e) => handleChange('coin', e.target.value)}
                    className="bg-white dark:bg-slate-700 dark:text-white p-2 rounded-md border border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all cursor-pointer"
                >
                    {CHART_ASSETS.map((asset) => (
                        <option key={asset.value} value={asset.value}>
                            {asset.label}
                        </option>
                    ))}
                </select>
            </div>

            <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400 ml-1">Period</label>
                <select
                    value={params.days.toString()} // Приводим к строке для корректной работы <select>
                    onChange={(e) => handleChange('days', e.target.value)}
                    className="bg-white dark:bg-slate-700 dark:text-white p-2 rounded-md border border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all cursor-pointer"
                >
                    {CHART_PERIODS.map((period) => (
                        <option key={period.value} value={period.value}>
                            {period.label}
                        </option>
                    ))}
                </select>
            </div>

        </div>
    );
}