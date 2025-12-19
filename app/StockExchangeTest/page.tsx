"use client";

import {
	Box,
	Text,
	Button,
	Input,
	VStack,
	Drawer,
	Portal,
	CloseButton,
	Table,
} from "@chakra-ui/react";
import { use, useEffect, useState } from "react";
import axios from "axios";
import useStockStore from "@/app/stores/stockStore";
 
type boughtStock = {
	symbol: string;
	amount: number;
	price: number;
	buyDate: Date;
};

export default function StockExchangeTest() {
	const [price, setPrice] = useState<number>(0);
	const [symbol, setSymbol] = useState<string>("");
	const [open, setOpen] = useState(false);
	// const [boughtStock, setBoughtStock] = useState<boughtStock[]>([]);
	const [hasStock, setHasStock] = useState<boolean>(false);
	const [butAmount, setButAmount] = useState<number>(0);
	const [sellAmount, setSellAmount] = useState<number>(0);
    const stockStore = useStockStore();

	const checkPrice = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		try {
			axios
				.get(
					`https://simple-node-livid.vercel.app/api/stock?symbol=${symbol}`
				)
				.then((res) => {
					const price = res.data.price;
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

		if (butAmount < 1) {
			console.log("Invalid Amount");
			return;
		}

		stockStore.setBuyStock(
            {
				symbol: symbol,
				amount: butAmount,
				price: price,
				buyDate: new Date().toISOString(),
			}
        );
	};

	return (
		<Box className="min-h-dvh w-full pt-24 flex items-start justify-center">
			<Box className="flex flex-col items-center justify-center w-full gap-4 text-white px-5">
				<Text>Stock Portfolio Test</Text>
				<Button
					variant="outline"
					size="sm"
					onClick={() => setOpen(true)}
				>
					Open Tools
				</Button>
				<Table.Root size="sm" variant="outline">
					<Table.Header>
						<Table.Row>
							<Table.ColumnHeader>Stock</Table.ColumnHeader>
							<Table.ColumnHeader>Category</Table.ColumnHeader>
							<Table.ColumnHeader>
								Buying Price
							</Table.ColumnHeader>
							<Table.ColumnHeader>Buy Date</Table.ColumnHeader>
						</Table.Row>
					</Table.Header>
					<Table.Body>
						{stockStore.boughtStockList.map((item) => (
							<Table.Row key={item.symbol}>
								<Table.Cell>{item.symbol}</Table.Cell>
								<Table.Cell>{item.amount}</Table.Cell>
								<Table.Cell>{item.price}</Table.Cell>
								<Table.Cell>
									{new Date(item.buyDate).toLocaleString()}
								</Table.Cell>
							</Table.Row>
						))}
					</Table.Body>
				</Table.Root>
			</Box>

			<Drawer.Root open={open} onOpenChange={(e) => setOpen(e.open)}>
				<Portal>
					<Drawer.Backdrop />
					<Drawer.Positioner>
						<Drawer.Content>
							<Drawer.Header>
								<Drawer.Title>Tools</Drawer.Title>
							</Drawer.Header>
							<Drawer.Body>
								<VStack gap="4">
									<VStack
										justify="center"
										gap="2"
										align="start"
										width="100%"
									>
										<form
											onSubmit={checkPrice}
											className="flex flex-row gap-2 items-center w-full"
										>
											<Input
												placeholder="Stock Name"
												width={40}
												onChange={(e) =>
													setSymbol(e.target.value)
												}
											/>
											<Button type="submit">
												Price Check
											</Button>
										</form>
										{price > 0 && (
											<Text>Price: {price} USD</Text>
										)}
									</VStack>

									<VStack
										justify="center"
										gap="2"
										align="start"
										width="100%"
									>
										<form
											onSubmit={buyStock}
											className="flex flex-row gap-2 items-center w-full"
										>
											<Input
												type="number"
												placeholder="Buy Amount"
												onChange={(e) =>
													setButAmount(
														parseInt(e.target.value)
													)
												}
											/>
											<Button type="submit">Buy</Button>
										</form>
									</VStack>

									<VStack
										justify="center"
										gap="2"
										align="start"
										width="100%"
									>
										<form
											onSubmit={checkPrice}
											className="flex flex-row gap-2 items-center w-full"
										>
											<Input
												type="number"
												placeholder="Sell Amount"
												onChange={(e) =>
													setSellAmount(
														parseInt(e.target.value)
													)
												}
											/>
											<Button type="submit">Sell</Button>
										</form>
									</VStack>
								</VStack>
							</Drawer.Body>

							<Drawer.CloseTrigger asChild>
								<CloseButton size="sm" />
							</Drawer.CloseTrigger>
						</Drawer.Content>
					</Drawer.Positioner>
				</Portal>
			</Drawer.Root>
		</Box>
	);
}
