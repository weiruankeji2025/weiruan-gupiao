import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import {
  Row,
  Col,
  Card,
  Typography,
  Statistic,
  Button,
  Space,
  Tabs,
  Descriptions,
  Spin,
  message,
} from 'antd'
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  StarOutlined,
  StarFilled,
} from '@ant-design/icons'
import { getStockDetail, getKlineData, getCompanyInfo } from '../services/stockApi'
import { useWatchlistStore } from '../store/useWatchlistStore'
import StockChart from '../components/StockChart'
import type { Stock, KlineData, CompanyInfo } from '../types'
import './StockDetailPage.css'

const { Title, Text } = Typography

const StockDetailPage = () => {
  const { symbol } = useParams<{ symbol: string }>()
  const [stock, setStock] = useState<Stock | null>(null)
  const [klineData, setKlineData] = useState<KlineData[]>([])
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [period, setPeriod] = useState<'1d' | '1w' | '1m'>('1d')

  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlistStore()
  const inWatchlist = symbol ? isInWatchlist(symbol) : false

  useEffect(() => {
    if (symbol) {
      loadData()
      const interval = setInterval(() => {
        loadStockData()
      }, 30000)
      return () => clearInterval(interval)
    }
  }, [symbol])

  useEffect(() => {
    if (symbol) {
      loadKlineData()
    }
  }, [period, symbol])

  const loadData = async () => {
    if (!symbol) return

    try {
      setLoading(true)
      const [stockData, kline, company] = await Promise.all([
        getStockDetail(symbol),
        getKlineData(symbol, period),
        getCompanyInfo(symbol),
      ])

      setStock(stockData)
      setKlineData(kline)
      setCompanyInfo(company)
    } catch (error) {
      console.error('加载股票详情失败:', error)
      message.error('加载股票详情失败')
    } finally {
      setLoading(false)
    }
  }

  const loadStockData = async () => {
    if (!symbol) return
    try {
      const stockData = await getStockDetail(symbol)
      setStock(stockData)
    } catch (error) {
      console.error('刷新股票数据失败:', error)
    }
  }

  const loadKlineData = async () => {
    if (!symbol) return
    try {
      const kline = await getKlineData(symbol, period)
      setKlineData(kline)
    } catch (error) {
      console.error('加载K线数据失败:', error)
    }
  }

  const handleWatchlistToggle = () => {
    if (!stock) return

    if (inWatchlist) {
      removeFromWatchlist(stock.symbol)
      message.success('已从自选股移除')
    } else {
      addToWatchlist({
        symbol: stock.symbol,
        name: stock.name,
        market: stock.market.toLowerCase() as 'cn' | 'hk' | 'us',
      })
      message.success('已添加到自选股')
    }
  }

  if (loading || !stock) {
    return (
      <div className="loading-container">
        <Spin size="large" tip="加载中..." />
      </div>
    )
  }

  const isPositive = stock.change >= 0

  return (
    <div className="stock-detail-page fade-in">
      <div className="stock-header-section">
        <div className="stock-info">
          <Title level={2}>
            {stock.name}
            <Text type="secondary" style={{ fontSize: 18, marginLeft: 16 }}>
              {stock.symbol}
            </Text>
          </Title>
          <Space size="large">
            <Statistic
              value={stock.price}
              precision={2}
              valueStyle={{
                color: isPositive ? '#cf1322' : '#389e0d',
                fontSize: 48,
              }}
              prefix="¥"
            />
            <Statistic
              value={stock.changePercent}
              precision={2}
              valueStyle={{
                color: isPositive ? '#cf1322' : '#389e0d',
                fontSize: 24,
              }}
              prefix={isPositive ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
              suffix="%"
            />
            <Statistic
              value={stock.change}
              precision={2}
              valueStyle={{
                color: isPositive ? '#cf1322' : '#389e0d',
                fontSize: 24,
              }}
              prefix={isPositive ? '+' : ''}
            />
          </Space>
        </div>
        <Button
          type={inWatchlist ? 'default' : 'primary'}
          size="large"
          icon={inWatchlist ? <StarFilled /> : <StarOutlined />}
          onClick={handleWatchlistToggle}
        >
          {inWatchlist ? '已添加自选' : '添加自选'}
        </Button>
      </div>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={16}>
          <Card title="走势图" className="chart-card">
            <Tabs
              activeKey={period}
              onChange={(key) => setPeriod(key as '1d' | '1w' | '1m')}
              items={[
                { key: '1d', label: '日线' },
                { key: '1w', label: '周线' },
                { key: '1m', label: '月线' },
              ]}
            />
            <StockChart data={klineData} height={450} />
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card title="交易数据" className="info-card">
            <Descriptions column={1} size="small">
              <Descriptions.Item label="最高">¥{stock.high?.toFixed(2)}</Descriptions.Item>
              <Descriptions.Item label="最低">¥{stock.low?.toFixed(2)}</Descriptions.Item>
              <Descriptions.Item label="今开">¥{stock.open?.toFixed(2)}</Descriptions.Item>
              <Descriptions.Item label="昨收">
                ¥{stock.previousClose?.toFixed(2)}
              </Descriptions.Item>
              <Descriptions.Item label="成交量">
                {stock.volume ? (stock.volume / 10000).toFixed(0) : '-'}万
              </Descriptions.Item>
              <Descriptions.Item label="市值">
                {stock.marketCap
                  ? `¥${(stock.marketCap / 100000000).toFixed(2)}亿`
                  : '-'}
              </Descriptions.Item>
            </Descriptions>
          </Card>

          {companyInfo && (
            <Card title="公司信息" className="info-card" style={{ marginTop: 16 }}>
              <Descriptions column={1} size="small">
                <Descriptions.Item label="行业">{companyInfo.industry}</Descriptions.Item>
                <Descriptions.Item label="板块">{companyInfo.sector}</Descriptions.Item>
                <Descriptions.Item label="市盈率">
                  {companyInfo.peRatio?.toFixed(2)}
                </Descriptions.Item>
                <Descriptions.Item label="股息率">
                  {companyInfo.dividendYield?.toFixed(2)}%
                </Descriptions.Item>
                <Descriptions.Item label="Beta">
                  {companyInfo.beta?.toFixed(2)}
                </Descriptions.Item>
                <Descriptions.Item label="每股收益">
                  ¥{companyInfo.eps?.toFixed(2)}
                </Descriptions.Item>
              </Descriptions>
            </Card>
          )}
        </Col>
      </Row>

      {companyInfo?.description && (
        <Card title="公司简介" style={{ marginTop: 16 }}>
          <Text>{companyInfo.description}</Text>
        </Card>
      )}
    </div>
  )
}

export default StockDetailPage
