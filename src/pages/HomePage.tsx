import { useEffect, useState } from 'react'
import { Row, Col, Typography, Divider, Spin } from 'antd'
import { getMarketIndices, getPopularStocks } from '../services/stockApi'
import IndexCard from '../components/IndexCard'
import StockCard from '../components/StockCard'
import type { IndexData, Stock } from '../types'
import './HomePage.css'

const { Title } = Typography

const HomePage = () => {
  const [cnIndices, setCnIndices] = useState<IndexData[]>([])
  const [hkIndices, setHkIndices] = useState<IndexData[]>([])
  const [usIndices, setUsIndices] = useState<IndexData[]>([])
  const [hotStocks, setHotStocks] = useState<Stock[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
    const interval = setInterval(loadData, 30000) // 30秒刷新一次
    return () => clearInterval(interval)
  }, [])

  const loadData = async () => {
    try {
      const [cn, hk, us, cnStocks, usStocks] = await Promise.all([
        getMarketIndices('cn'),
        getMarketIndices('hk'),
        getMarketIndices('us'),
        getPopularStocks('cn'),
        getPopularStocks('us'),
      ])

      setCnIndices(cn)
      setHkIndices(hk)
      setUsIndices(us)
      setHotStocks([...cnStocks.slice(0, 3), ...usStocks.slice(0, 3)])
    } catch (error) {
      console.error('加载数据失败:', error)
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
    <div className="home-page fade-in">
      <div className="welcome-section">
        <Title level={2}>全球股市实时追踪</Title>
        <p className="subtitle">覆盖A股、港股、美股等主要市场，实时更新股价数据</p>
      </div>

      <Divider orientation="left">
        <Title level={3}>A股市场</Title>
      </Divider>
      <Row gutter={[16, 16]}>
        {cnIndices.map(index => (
          <Col xs={24} sm={12} md={8} key={index.symbol}>
            <IndexCard index={index} />
          </Col>
        ))}
      </Row>

      <Divider orientation="left">
        <Title level={3}>港股市场</Title>
      </Divider>
      <Row gutter={[16, 16]}>
        {hkIndices.map(index => (
          <Col xs={24} sm={12} md={8} key={index.symbol}>
            <IndexCard index={index} />
          </Col>
        ))}
      </Row>

      <Divider orientation="left">
        <Title level={3}>美股市场</Title>
      </Divider>
      <Row gutter={[16, 16]}>
        {usIndices.map(index => (
          <Col xs={24} sm={12} md={8} key={index.symbol}>
            <IndexCard index={index} />
          </Col>
        ))}
      </Row>

      <Divider orientation="left">
        <Title level={3}>热门股票</Title>
      </Divider>
      <Row gutter={[16, 16]}>
        {hotStocks.map(stock => (
          <Col xs={24} sm={12} md={8} lg={6} key={stock.symbol}>
            <StockCard stock={stock} />
          </Col>
        ))}
      </Row>
    </div>
  )
}

export default HomePage
