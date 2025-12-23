import { Card, Statistic, Row, Col } from 'antd'
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons'
import type { IndexData } from '../types'
import './IndexCard.css'

interface IndexCardProps {
  index: IndexData
}

const IndexCard = ({ index }: IndexCardProps) => {
  const isPositive = index.change >= 0

  return (
    <Card className="index-card" bordered={false}>
      <Statistic
        title={<span className="index-title">{index.name}</span>}
        value={index.price}
        precision={2}
        valueStyle={{
          color: isPositive ? '#cf1322' : '#389e0d',
          fontSize: 28,
          fontWeight: 'bold'
        }}
        prefix={isPositive ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
        suffix={
          <span style={{ fontSize: 16 }}>
            {isPositive ? '+' : ''}{index.changePercent.toFixed(2)}%
          </span>
        }
      />
      <div className="index-change" style={{ color: isPositive ? '#cf1322' : '#389e0d' }}>
        {isPositive ? '+' : ''}{index.change.toFixed(2)}
      </div>
    </Card>
  )
}

export default IndexCard
