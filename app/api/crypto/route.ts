import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const {searchParams} = new URL(request.url);

    const coin = searchParams.get('coin') || 'bitcoin';
    const days = searchParams.get('days') || '365';

    try {
        const response = await fetch(
            `https://api.coingecko.com/api/v3/coins/${coin}/market_chart?vs_currency=usd&days=${days}`,
            {
                next: {revalidate: 60}
            }
        );

        if (!response.ok) {
            throw new Error('CoinGecko API error');
        }

        const data = await response.json();

        if (!data.prices) {
            return new Response(
                JSON.stringify({error: 'Invalid data from API'}),
                {
                    status: 400,
                    headers: {'Content-Type': 'application/json'}
                }
            );
        }

        const formattedData = data.prices.map((item: [number, number]) => ({
            time: new Date(item[0]).toLocaleDateString(),
            price: Math.round(item[1]),
        }));

        return NextResponse.json(formattedData);
    } catch (error) {
        console.error('Fetch error:', error);
        return new Response(
            JSON.stringify({error: 'Failed to fetch crypto data'}),
            {
                status: 500,
                headers: {'Content-Type': 'application/json'}
            }
        );
    }
}