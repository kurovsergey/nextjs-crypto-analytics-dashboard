"use client"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import {useCryptoChart} from "@/src/context/CryptoChartContext";

export default function CryptoChartDisplay() {
    const { data, params, scale, isLoading, isError } = useCryptoChart();

    if (isError) {
        return null;
    }

    if (isLoading) {
        return (
            <div className="h-[400px] w-full flex flex-col gap-4 animate-pulse">
                <p>Load data...</p>
            </div>
        );
    }

    return ((!isLoading && data) &&
        <>
            <ResponsiveContainer className="mt-4" width="100%" height={400}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3"/>
                    <XAxis dataKey="time"/>
                    <YAxis
                        dataKey="price"
                        scale={scale}
                        domain={['dataMin', 'dataMax + 10000']}
                        tickFormatter={(val) => {
                            if (+val <= 0) return '';
                            if (+val >= 1000) return `$${(val / 1000).toLocaleString()}k`;
                            return `$${val}`;
                        }}
                        stroke="#94a3b8"
                        allowDataOverflow={false}
                        base={10}
                        tickLine={false}
                        axisLine={false}
                        fontSize={12}/>
                    <Tooltip/>
                    <Line
                        type="monotone"
                        dataKey="price"
                        stroke="#3b82f6"
                        isAnimationActive={false}
                    />
                </LineChart>
            </ResponsiveContainer>
            <div
                className="mt-4 flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-4">
                <span>{new Date().toLocaleString()}</span>
                <span className="font-mono uppercase">{params.coin} / USD</span>
            </div>
        </>
    );
}