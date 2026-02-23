"use client"
import { useCallback } from 'react';
import { toPng } from 'html-to-image';
import { useCryptoChart } from "@/src/context/CryptoChartContext";

interface ExportButtonProps {
    targetRef: React.RefObject<HTMLDivElement | null>;
}

export default function ExportButton({ targetRef }: ExportButtonProps) {
    const { params } = useCryptoChart();

    const handleExport = useCallback(async () => {
        if (!targetRef?.current) {
            return;
        }

        try {
            const dataUrl = await toPng(targetRef?.current, {
                cacheBust: true,
                pixelRatio: 2,
            });

            const link = document.createElement('a');
            link.download = `gemini-crypto-${params.coin}-period_${params.days}.png`;
            link.href = dataUrl;
            link.click();
        } catch (err) {
            console.error('Export failed', err);
        }
    }, [targetRef, params.coin]);

    return (
        <button
            onClick={handleExport}
            className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-md text-xs font-medium transition-colors border border-slate-200 dark:border-slate-700"
        >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            PNG
        </button>
    );
}