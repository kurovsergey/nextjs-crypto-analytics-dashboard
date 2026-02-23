"use client"

import CryptoChart from '@/src/components/chart/CryptoChart';
import {ThemeToggle} from "@/src/components/theme/ThemeToggle";

export default function Home() {
  return (
      <main className="min-h-screen p-8 bg-white dark:bg-slate-950 transition-colors duration-300">

          <div className=" mx-auto space-y-6">
              <header className="flex flex-col justify-between">
                  <div className="text-right">
                      <ThemeToggle/>
                  </div>
                  <div className="text-center">
                      <h1 className="text-2xl font-bold text-center">Crypto App</h1>
                  </div>
              </header>
          </div>
          <CryptoChart/>
      </main>
  );
}