import { useQuery } from '@tanstack/react-query'
import { fetchCryptoData } from '@/src/lib/api'

export function useCrypto(coin: string, days: number) {
    return useQuery({
        queryKey: ['crypto', coin, days],
        queryFn() {
            return fetchCryptoData(coin, days);
        },
        staleTime: 1000 * 60 * 5,
    })
}