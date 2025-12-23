import { Card, Typography, Space, Tag } from 'antd'
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import type { Stock } from '../types'
import './StockCard.css'

const { Text, Title } = Typography

interface StockCardProps {
  stock: Stock
}

const StockCard = ({ stock }: StockCardProps) => {
  const navigate = useNavigate()
  const isPositive = stock.change >= 0

  const handleClick = () => {
    navigate(`/stock/${stock.symbol}`)
  }

  return (
    <Card
      hoverable
      className="stock-card"
      onClick={handleClick}
      styles={{ body: { padding: 20 } }}
    >
      <Space direction="vertical" style={{ width: '100%' }} size="small">
        <div className="stock-header">
          <div>
            <Title level={5} style={{ margin: 0 }}>
              {stock.name}
            </Title>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {stock.symbol}
            </Text>
          </div>
          <Tag color={stock.market === 'CN' ? 'red' : stock.market === 'HK' ? 'orange' : 'blue'}>
            {stock.market}
          </Tag>
        </div>

        <div className="stock-price">
          <Title level={3} style={{ margin: 0 }}>
            ¥{stock.price.toFixed(2)}
          </Title>
        </div>

        <div className={`stock-change ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
          <Text className={isPositive ? 'positive' : 'negative'}>
            {isPositive ? '+' : ''}{stock.change.toFixed(2)} ({isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%)
          </Text>
        </div>

        {stock.volume && (
          <Text type="secondary" style={{ fontSize: 12 }}>
            成交量: {(stock.volume / 10000).toFixed(0)}万
          </Text>
        )}
      </Space>
    </Card>
  )
}

export default StockCard
