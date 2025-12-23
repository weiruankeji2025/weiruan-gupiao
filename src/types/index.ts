// 股票数据类型定义

export interface Stock {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume?: number
  marketCap?: number
  high?: number
  low?: number
  open?: number
  previousClose?: number
  market: 'CN' | 'HK' | 'US'
}

export interface IndexData {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  market: 'CN' | 'HK' | 'US'
}

export interface KlineData {
  time: string
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export interface CompanyInfo {
  symbol: string
  name: string
  description?: string
  sector?: string
  industry?: string
  website?: string
  ceo?: string
  employees?: number
  marketCap?: number
  peRatio?: number
  dividendYield?: number
  beta?: number
  eps?: number
}

export type MarketType = 'cn' | 'hk' | 'us'

export interface WatchlistItem {
  symbol: string
  name: string
  market: MarketType
  addedAt: number
}
