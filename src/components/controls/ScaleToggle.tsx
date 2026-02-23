"use client"

import { useCryptoChart } from "@/src/context/CryptoChartContext";
import { CHART_SCALES_LIST } from "@/src/config/params";

export default function ScaleToggle() {
    const { scale, setScale } = useCryptoChart();

    return (
        <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
            {CHART_SCALES_LIST.map((s) => (
                <button
                    key={s.value}
                    onClick={() => setScale(s.value)}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-all cursor-pointer ${
                        scale === s.value
                            ? "bg-white dark:bg-slate-600 shadow-sm text-slate-900 dark:text-white"
                            : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                    }`}
                >
                    {s.label}
                </button>
            ))}
        </div>
    );
}