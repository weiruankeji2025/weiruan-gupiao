import { useEffect, useState } from 'react'
import { Row, Col, Typography, Empty, Button, Card, message } from 'antd'
import { DeleteOutlined } from '@ant-design/icons'
import { useWatchlistStore } from '../store/useWatchlistStore'
import { getStockDetail } from '../services/stockApi'
import StockCard from '../components/StockCard'
import type { Stock } from '../types'
import './WatchlistPage.css'

const { Title } = Typography

const WatchlistPage = () => {
  const { watchlist, removeFromWatchlist } = useWatchlistStore()
  const [stocks, setStocks] = useState<Stock[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadWatchlistStocks()
    const interval = setInterval(loadWatchlistStocks, 30000)
    return () => clearInterval(interval)
  }, [watchlist])

  const loadWatchlistStocks = async () => {
    if (watchlist.length === 0) {
      setStocks([])
      return
    }

    try {
      setLoading(true)
      const stockPromises = watchlist.map(item => getStockDetail(item.symbol))
      const stockData = await Promise.all(stockPromises)
      setStocks(stockData)
    } catch (error) {
      console.error('加载自选股数据失败:', error)
      message.error('加载自选股数据失败')
    } finally {
      setLoading(false)
    }
  }

  const handleRemove = (symbol: string, e: React.MouseEvent) => {
    e.stopPropagation()
    removeFromWatchlist(symbol)
    message.success('已从自选股移除')
  }

  if (watchlist.length === 0) {
    return (
      <div className="watchlist-page">
        <Title level={2}>我的自选股</Title>
        <div className="empty-container">
          <Empty
            description="暂无自选股，快去添加喜欢的股票吧"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="watchlist-page fade-in">
      <div className="watchlist-header">
        <Title level={2}>我的自选股</Title>
        <div className="watchlist-count">共 {watchlist.length} 只</div>
      </div>

      <Row gutter={[16, 16]}>
        {stocks.map(stock => (
          <Col xs={24} sm={12} md={8} lg={6} key={stock.symbol}>
            <div className="watchlist-stock-card">
              <StockCard stock={stock} />
              <Button
                type="text"
                danger
                icon={<DeleteOutlined />}
                className="remove-button"
                onClick={(e) => handleRemove(stock.symbol, e)}
              >
                移除
              </Button>
            </div>
          </Col>
        ))}
      </Row>
    </div>
  )
}

export default WatchlistPage
