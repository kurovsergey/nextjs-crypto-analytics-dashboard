"use client"

import { CryptoChartProvider } from "@/src/context/CryptoChartContext";
import ChartControls from "@/src/components/controls/ChartControls";
import ScaleToggle from "@/src/components/controls/ScaleToggle";
import CryptoChartDisplay from "@/src/components/chart/CryptoChartDisplay";
import ChartStatus from "@/src/components/chart/ChartStatus";
import {useRef} from "react";
import ExportButton from "@/src/components/controls/ExportButton";

export default function CryptoChart() {
	const chartRef = useRef<HTMLDivElement>(null);

	return (
		<CryptoChartProvider>
			<div
				className="p-6 bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 space-y-4">
				<div className="flex justify-between items-center flex-wrap gap-4">
					<ChartControls/>
					<ExportButton targetRef={chartRef}/>
					<ScaleToggle/>
				</div>

				<ChartStatus/>
				<div
					ref={chartRef}
					className="relative p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800"
				>
					<CryptoChartDisplay/>
				</div>
			</div>
		</CryptoChartProvider>
	);
}