import axios from 'axios'
import type { Stock, IndexData, KlineData, CompanyInfo } from '../types'

// 模拟数据服务 - 实际项目中替换为真实API
// 可以使用 Yahoo Finance API, Alpha Vantage, 或其他金融数据API

const api = axios.create({
  timeout: 10000,
})

// 主要市场指数
const INDICES = {
  cn: [
    { symbol: '000001.SS', name: '上证指数' },
    { symbol: '399001.SZ', name: '深证成指' },
    { symbol: '399006.SZ', name: '创业板指' },
  ],
  hk: [
    { symbol: '^HSI', name: '恒生指数' },
    { symbol: '^HSCE', name: '国企指数' },
  ],
  us: [
    { symbol: '^DJI', name: '道琼斯' },
    { symbol: '^IXIC', name: '纳斯达克' },
    { symbol: '^GSPC', name: 'S&P 500' },
  ]
}

// 生成随机股价数据（用于演示）
const generateMockPrice = (base: number) => {
  const change = (Math.random() - 0.5) * base * 0.05
  return {
    price: +(base + change).toFixed(2),
    change: +change.toFixed(2),
    changePercent: +((change / base) * 100).toFixed(2)
  }
}

// 获取市场指数
export const getMarketIndices = async (market: 'cn' | 'hk' | 'us'): Promise<IndexData[]> => {
  // 模拟API延迟
  await new Promise(resolve => setTimeout(resolve, 300))

  const indices = INDICES[market]
  return indices.map(index => {
    const basePrices: Record<string, number> = {
      '000001.SS': 3100,
      '399001.SZ': 10500,
      '399006.SZ': 2100,
      '^HSI': 17500,
      '^HSCE': 6200,
      '^DJI': 37500,
      '^IXIC': 15200,
      '^GSPC': 4700,
    }

    const { price, change, changePercent } = generateMockPrice(basePrices[index.symbol] || 1000)

    return {
      symbol: index.symbol,
      name: index.name,
      price,
      change,
      changePercent,
      market: market.toUpperCase() as 'CN' | 'HK' | 'US'
    }
  })
}

// 获取热门股票
export const getPopularStocks = async (market: 'cn' | 'hk' | 'us'): Promise<Stock[]> => {
  await new Promise(resolve => setTimeout(resolve, 300))

  const stocks: Record<string, Array<{symbol: string, name: string, base: number}>> = {
    cn: [
      { symbol: '600519.SS', name: '贵州茅台', base: 1680 },
      { symbol: '000858.SZ', name: '五粮液', base: 168 },
      { symbol: '601318.SS', name: '中国平安', base: 52 },
      { symbol: '600036.SS', name: '招商银行', base: 35 },
      { symbol: '000001.SZ', name: '平安银行', base: 12 },
    ],
    hk: [
      { symbol: '0700.HK', name: '腾讯控股', base: 320 },
      { symbol: '9988.HK', name: '阿里巴巴', base: 78 },
      { symbol: '3690.HK', name: '美团', base: 125 },
      { symbol: '2318.HK', name: '中国平安', base: 42 },
      { symbol: '1299.HK', name: '友邦保险', base: 68 },
    ],
    us: [
      { symbol: 'AAPL', name: 'Apple Inc.', base: 185 },
      { symbol: 'MSFT', name: 'Microsoft', base: 378 },
      { symbol: 'GOOGL', name: 'Alphabet', base: 140 },
      { symbol: 'AMZN', name: 'Amazon', base: 155 },
      { symbol: 'TSLA', name: 'Tesla', base: 245 },
      { symbol: 'NVDA', name: 'NVIDIA', base: 495 },
    ]
  }

  return stocks[market].map(stock => {
    const { price, change, changePercent } = generateMockPrice(stock.base)
    return {
      symbol: stock.symbol,
      name: stock.name,
      price,
      change,
      changePercent,
      volume: Math.floor(Math.random() * 100000000),
      marketCap: Math.floor(Math.random() * 1000000000000),
      market: market.toUpperCase() as 'CN' | 'HK' | 'US'
    }
  })
}

// 获取股票详情
export const getStockDetail = async (symbol: string): Promise<Stock> => {
  await new Promise(resolve => setTimeout(resolve, 300))

  // 从symbol判断市场
  let market: 'CN' | 'HK' | 'US' = 'US'
  if (symbol.includes('.SS') || symbol.includes('.SZ')) market = 'CN'
  else if (symbol.includes('.HK')) market = 'HK'

  const basePrice = Math.random() * 500 + 50
  const { price, change, changePercent } = generateMockPrice(basePrice)

  return {
    symbol,
    name: `股票 ${symbol}`,
    price,
    change,
    changePercent,
    volume: Math.floor(Math.random() * 100000000),
    marketCap: Math.floor(Math.random() * 1000000000000),
    high: price * 1.02,
    low: price * 0.98,
    open: price * 0.99,
    previousClose: price - change,
    market
  }
}

// 获取K线数据
export const getKlineData = async (symbol: string, period: '1d' | '1w' | '1m' = '1d'): Promise<KlineData[]> => {
  await new Promise(resolve => setTimeout(resolve, 300))

  const days = period === '1d' ? 60 : period === '1w' ? 52 : 12
  const data: KlineData[] = []
  let basePrice = 100

  for (let i = 0; i < days; i++) {
    const change = (Math.random() - 0.5) * 5
    const open = basePrice
    const close = basePrice + change
    const high = Math.max(open, close) + Math.random() * 2
    const low = Math.min(open, close) - Math.random() * 2

    const date = new Date()
    if (period === '1d') {
      date.setDate(date.getDate() - (days - i))
    } else if (period === '1w') {
      date.setDate(date.getDate() - (days - i) * 7)
    } else {
      date.setMonth(date.getMonth() - (days - i))
    }

    data.push({
      time: date.toISOString().split('T')[0],
      open: +open.toFixed(2),
      high: +high.toFixed(2),
      low: +low.toFixed(2),
      close: +close.toFixed(2),
      volume: Math.floor(Math.random() * 10000000)
    })

    basePrice = close
  }

  return data
}

// 获取公司信息
export const getCompanyInfo = async (symbol: string): Promise<CompanyInfo> => {
  await new Promise(resolve => setTimeout(resolve, 300))

  return {
    symbol,
    name: `公司 ${symbol}`,
    description: '这是一家领先的科技公司，专注于创新技术和产品研发。',
    sector: '科技',
    industry: '软件服务',
    website: 'https://example.com',
    ceo: '张三',
    employees: 50000,
    marketCap: 1000000000000,
    peRatio: 25.5,
    dividendYield: 1.2,
    beta: 1.15,
    eps: 5.68
  }
}

// 搜索股票
export const searchStocks = async (query: string): Promise<Stock[]> => {
  await new Promise(resolve => setTimeout(resolve, 300))

  // 简单的模拟搜索
  const allStocks = [
    ...(await getPopularStocks('cn')),
    ...(await getPopularStocks('hk')),
    ...(await getPopularStocks('us'))
  ]

  return allStocks.filter(stock =>
    stock.symbol.toLowerCase().includes(query.toLowerCase()) ||
    stock.name.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 10)
}
