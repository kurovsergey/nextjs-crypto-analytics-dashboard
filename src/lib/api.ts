export async function fetchCryptoData(coin: string = 'bitcoin', days: number = 7) {
    const response = await fetch(`/api/crypto?coin=${coin}&days=${days}`);
    if (!response.ok) {
        throw new Error('Failed to fetch data');
    }
    return response.json();
}