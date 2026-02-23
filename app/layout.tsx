import './globals.css'
import { ThemeProvider } from "@/src/providers/theme-provider"
import { QueryProvider } from "@/src/providers/query-provider.tsx";

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
        <body>
            <ThemeProvider>
                <QueryProvider>
                    {children}
                </QueryProvider>
            </ThemeProvider>
        </body>
        </html>
    )
}