"use client";

import {
	Box,
	Text,
	Button,
	Input,
	VStack,
	HStack,
	Drawer,
	Portal,
	CloseButton,
	Table,
} from "@chakra-ui/react";
import { useStockManagement } from "./utils/stockManagement";

export default function StockExchangeTest() {
	const {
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
		currentLocalTime,
	} = useStockManagement();

	return (
		<Box className="min-h-dvh w-full pt-24 flex items-start justify-center">
			<Box className="flex flex-col items-center justify-center w-full gap-4 text-white px-5">
				<Text fontSize="4xl">Stock Portfolio</Text>
				<Text>
					Price Update Time: {currentLocalTime?.toLocaleString()}
				</Text>
				<HStack>
					<Button
						variant="outline"
						size="sm"
						onClick={() => setOpen(true)}
					>
						Open Tools
					</Button>
					<Button
						variant="outline"
						size="sm"
						onClick={() => checkMySymbolPrice()}
					>
						Update Price
					</Button>
				</HStack>
				<Box className="flex flex-row-reverse w-full justify-center align-start gap-4 min-h-[70dvh] max-w-[90dvw]">
					{false && (
						<Box className="px-4 pt-4 bg-zinc-800">
							<VStack gap="4">
								<Text>Tools</Text>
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
						</Box>
					)}
					{/* <Table.Root size="sm" variant="outline" className="h-fit max-w-[90dvw] overflow-auto" >
						<Table.Header>
							<Table.Row>
								<Table.ColumnHeader>Stock</Table.ColumnHeader>
								<Table.ColumnHeader>
									Category
								</Table.ColumnHeader>
								<Table.ColumnHeader>
									Buying Price
								</Table.ColumnHeader>
								<Table.ColumnHeader>
									Buy Date
								</Table.ColumnHeader>
								<Table.ColumnHeader>
									Current Price
								</Table.ColumnHeader>
								<Table.ColumnHeader>
									Status
								</Table.ColumnHeader>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							{stockStore.boughtStockList.map((item) => (
								<Table.Row key={item.symbol}>
									<Table.Cell>{item.symbol}</Table.Cell>
									<Table.Cell>{item.amount}</Table.Cell>
									<Table.Cell>{item.price}</Table.Cell>
									<Table.Cell>
										{new Date(
											item.buyDate
										).toLocaleString()}
									</Table.Cell>
									<Table.Cell>{getMatchingSymbolPrice(item.symbol)}</Table.Cell>
									<Table.Cell>{calPercent(getMatchingSymbolPrice(item.symbol), item.price).toFixed(4)}</Table.Cell>
								</Table.Row>
							))}
						</Table.Body>
					</Table.Root> */}
					<div className="hidden sm:block">
						{/* DESKTOP TABLE */}
						<Table.Root
							size="sm"
							variant="outline"
							className="h-fit max-w-[90dvw] overflow-auto"
						>
							<Table.Header>
								<Table.Row>
									<Table.ColumnHeader>
										Stock
									</Table.ColumnHeader>
									<Table.ColumnHeader>
										Amount
									</Table.ColumnHeader>
									<Table.ColumnHeader>
										Buying Price
									</Table.ColumnHeader>
									<Table.ColumnHeader>
										Buy Date
									</Table.ColumnHeader>
									<Table.ColumnHeader>
										Current Price
									</Table.ColumnHeader>
									<Table.ColumnHeader>
										Status
									</Table.ColumnHeader>
								</Table.Row>
							</Table.Header>

							<Table.Body>
								{stockStore.boughtStockList.map((item) => (
									<Table.Row key={item.symbol}>
										<Table.Cell>{item.symbol}</Table.Cell>
										<Table.Cell>{item.amount}</Table.Cell>
										<Table.Cell>{item.price}</Table.Cell>
										<Table.Cell>
											{new Date(
												item.buyDate
											).toLocaleDateString()}
										</Table.Cell>
										<Table.Cell>
											{getMatchingSymbolPrice(
												item.symbol
											)}
										</Table.Cell>
										<Table.Cell
											className={
												calPercent(
													getMatchingSymbolPrice(
														item.symbol
													),
													item.price
												) >= 0
													? "text-green-600"
													: "text-red-600"
											}
										>
											{calPercent(
												getMatchingSymbolPrice(
													item.symbol
												),
												item.price
											).toFixed(4)}
											%
										</Table.Cell>
									</Table.Row>
								))}
							</Table.Body>
						</Table.Root>
					</div>
					<div className="sm:hidden space-y-3">
						{stockStore.boughtStockList.map((item) => {
							const current = getMatchingSymbolPrice(item.symbol);
							const percent = calPercent(current, item.price);

							return (
								<div
									key={item.symbol}
									className="rounded-lg border p-4 shadow-sm"
								>
									<div className="flex justify-between items-center">
										<span className="font-bold text-lg">
											{item.symbol}
										</span>
										<span
											className={
												percent >= 0
													? "text-green-600"
													: "text-red-600"
											}
										>
											{percent.toFixed(4)}%
										</span>
									</div>

									<div className="mt-2 text-sm space-y-1">
										<div>Amount: {item.amount}</div>
										<div>Buy Price: {item.price}</div>
										<div>Current: {current}</div>
										<div>
											Buy Date:{" "}
											{new Date(
												item.buyDate
											).toLocaleDateString()}
										</div>
									</div>
								</div>
							);
						})}
					</div>
				</Box>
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
											onSubmit={sellStock}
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
