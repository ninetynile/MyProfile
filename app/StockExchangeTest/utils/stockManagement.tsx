'use client'

import { use, useEffect, useState } from "react";
import axios from "axios";
import useStockStore from "@/app/stores/stockStore";

type boughtStock = {
    symbol: string;
    amount: number;
    price: number;
    buyDate: Date;
};

type allPrice = [{
    symbol: string;
    price: number;
}]

export function useStockManagement() {
    const [price, setPrice] = useState<number>(0);
	const [symbol, setSymbol] = useState<string>("");
	const [open, setOpen] = useState(false);
	// const [boughtStock, setBoughtStock] = useState<boughtStock[]>([]);
	const [hasStock, setHasStock] = useState<boolean>(false);
	const [buyAmount, setButAmount] = useState<number>(0);
	const [sellAmount, setSellAmount] = useState<number>(0);
	const [allPrice, setAllPrice] = useState<allPrice>();
    const [currentLocalTime, setCurrentLocalTime] = useState<Date>();

	const stockStore = useStockStore();

    useEffect(() => {
        setCurrentLocalTime(new Date())
    }, [allPrice])

	const checkPrice = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		try {
			axios
				.post('https://simple-node-livid.vercel.app/api/stock', {
					symbol: [symbol]
				})
				.then((res) => {
					const price = res.data.allPrice[0].price;
					setPrice(price);
					setHasStock(true);
				})
				.catch((err) => {
					console.log(err);
					setHasStock(false);
				});
		} catch {
			console.log("error");
			setHasStock(false);
		}
	};

	const buyStock = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (!hasStock) {
			console.log("Check Stock First");
			return;
		}

		if (buyAmount < 1) {
			console.log("Invalid Amount");
			return;
		}

		stockStore.buyStock({
			symbol: symbol,
			amount: buyAmount,
			price: price,
			buyDate: new Date().toISOString(),
		});
	};

	const checkMySymbolPrice = async () => {
		const mySymbols = stockStore.boughtStockList.map(
			(item) => item.symbol
		);
		try {
			axios
				.post('https://simple-node-livid.vercel.app/api/stock', {
					symbol: mySymbols
				})
				.then((res) => {
					if (res.data.allPrice) {
						setAllPrice(res.data.allPrice);
					}
				})
				.catch((err) => {
					console.log(err);
					setHasStock(false);
				});
		} catch {
			console.log("error");
			setHasStock(false);
		}
	};

	
	const sellStock = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (!hasStock) {
			console.log("Check Stock First");
			return;
		}

		if (sellAmount < 1) {
			console.log("Invalid Amount");
			return;
		}

		stockStore.sellStock(symbol, sellAmount);
	};
	
	const getMatchingSymbolPrice = (symbol: string) => {
		if (!allPrice) {
			return 0;
		}
		const matchingSymbol = allPrice.find((price) => price.symbol === symbol);
		if (!matchingSymbol) {
			return 0;
		}
		
		return matchingSymbol.price;
	}

	const calPercent = (curPrice : number, buyPrice : number) => {
		return (curPrice - buyPrice) / curPrice
	}


    return {
        setOpen,
        checkMySymbolPrice,
        getMatchingSymbolPrice,
        calPercent,
        open,
        checkPrice,
        setSymbol,
        buyStock,
        setButAmount,
        sellStock,
        setSellAmount,
        stockStore,
        price,
        currentLocalTime
    };
}
