import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { WatchlistItem } from '../types'

interface WatchlistStore {
  watchlist: WatchlistItem[]
  addToWatchlist: (item: Omit<WatchlistItem, 'addedAt'>) => void
  removeFromWatchlist: (symbol: string) => void
  isInWatchlist: (symbol: string) => boolean
  clearWatchlist: () => void
}

export const useWatchlistStore = create<WatchlistStore>()(
  persist(
    (set, get) => ({
      watchlist: [],

      addToWatchlist: (item) => {
        const { watchlist } = get()
        if (!watchlist.find(w => w.symbol === item.symbol)) {
          set({
            watchlist: [...watchlist, { ...item, addedAt: Date.now() }]
          })
        }
      },

      removeFromWatchlist: (symbol) => {
        set({
          watchlist: get().watchlist.filter(w => w.symbol !== symbol)
        })
      },

      isInWatchlist: (symbol) => {
        return get().watchlist.some(w => w.symbol === symbol)
      },

      clearWatchlist: () => {
        set({ watchlist: [] })
      }
    }),
    {
      name: 'watchlist-storage'
    }
  )
)
