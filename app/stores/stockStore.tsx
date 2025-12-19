import { create } from "zustand";
import { persist } from "zustand/middleware";

type BoughtStock = {
  symbol: string;
  amount: number;
  price: number;
  buyDate: string; // 👈 store as ISO string
};

type StockStore = {
  boughtStockList: BoughtStock[];
  setBuyStock: (stock: BoughtStock) => void;
};


const useStockStore = create<StockStore>()(
  persist(
    (set) => ({
      boughtStockList: [],

      setBuyStock: (boughtStock) =>
        set((state) => ({
          boughtStockList: [...state.boughtStockList, boughtStock],
        })),
    }),
    {
      name: "boughtStockList-data",
    }
  )
);

export default useStockStore;