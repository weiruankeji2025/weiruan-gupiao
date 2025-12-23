import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Row, Col, Typography, Divider, Spin } from 'antd'
import { getMarketIndices, getPopularStocks } from '../services/stockApi'
import IndexCard from '../components/IndexCard'
import StockCard from '../components/StockCard'
import type { IndexData, Stock, MarketType } from '../types'
import './MarketPage.css'

const { Title } = Typography

const MARKET_NAMES: Record<MarketType, string> = {
  cn: 'A股市场',
  hk: '港股市场',
  us: '美股市场',
}

const MarketPage = () => {
  const { marketType } = useParams<{ marketType: MarketType }>()
  const [indices, setIndices] = useState<IndexData[]>([])
  const [stocks, setStocks] = useState<Stock[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (marketType) {
      loadData()
      const interval = setInterval(loadData, 30000)
      return () => clearInterval(interval)
    }
  }, [marketType])

  const loadData = async () => {
    if (!marketType) return

    try {
      setLoading(true)
      const [indexData, stockData] = await Promise.all([
        getMarketIndices(marketType as 'cn' | 'hk' | 'us'),
        getPopularStocks(marketType as 'cn' | 'hk' | 'us'),
      ])

      setIndices(indexData)
      setStocks(stockData)
    } catch (error) {
      console.error('加载市场数据失败:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <Spin size="large" tip="加载中..." />
      </div>
    )
  }

  return (
    <div className="market-page fade-in">
      <Title level={2}>{MARKET_NAMES[marketType as MarketType]}</Title>

      <Divider orientation="left">
        <Title level={3}>市场指数</Title>
      </Divider>
      <Row gutter={[16, 16]}>
        {indices.map(index => (
          <Col xs={24} sm={12} md={8} key={index.symbol}>
            <IndexCard index={index} />
          </Col>
        ))}
      </Row>

      <Divider orientation="left">
        <Title level={3}>热门股票</Title>
      </Divider>
      <Row gutter={[16, 16]}>
        {stocks.map(stock => (
          <Col xs={24} sm={12} md={8} lg={6} key={stock.symbol}>
            <StockCard stock={stock} />
          </Col>
        ))}
      </Row>
    </div>
  )
}

export default MarketPage
