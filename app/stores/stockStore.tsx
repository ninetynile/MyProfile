import { create } from "zustand";
import { persist } from "zustand/middleware";

type BoughtStock = {
  symbol: string;
  amount: number;
  price: number;     // buy price
  buyDate: string;
};

type StockStore = {
  boughtStockList: BoughtStock[];
  buyStock: (stock: BoughtStock) => void;
  sellStock: (symbol: string, amount: number) => void;
  clearStock: () => void;
};

const useStockStore = create<StockStore>()(
  persist(
    (set) => ({
      boughtStockList: [],

      // BUY (add or increase amount)
      buyStock: (stock) =>
        set((state) => {
          const existing = state.boughtStockList.find(
            (s) => s.symbol === stock.symbol
          );

          if (existing) {
            return {
              boughtStockList: state.boughtStockList.map((s) =>
                s.symbol === stock.symbol
                  ? {
                      ...s,
                      amount: s.amount + stock.amount,
                      price: stock.price, // optional: overwrite or avg
                    }
                  : s
              ),
            };
          }

          return {
            boughtStockList: [...state.boughtStockList, stock],
          };
        }),

      // SELL
      sellStock: (symbol, amount) =>
        set((state) => ({
          boughtStockList: state.boughtStockList
            .map((s) =>
              s.symbol === symbol
                ? { ...s, amount: s.amount - amount }
                : s
            )
            .filter((s) => s.amount > 0), // remove if zero
        })),

      clearStock: () => set({ boughtStockList: [] }),
    }),
    {
      name: "boughtStockList-data",
    }
  )
);

export default useStockStore;
