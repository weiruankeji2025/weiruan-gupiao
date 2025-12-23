import { useState } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { Layout as AntLayout, Menu, Input, theme } from 'antd'
import {
  HomeOutlined,
  StockOutlined,
  StarOutlined,
  GlobalOutlined,
  SearchOutlined,
} from '@ant-design/icons'
import type { MenuProps } from 'antd'
import './Layout.css'

const { Header, Content, Sider } = AntLayout
const { Search } = Input

const Layout = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  const {
    token: { colorBgContainer },
  } = theme.useToken()

  const menuItems: MenuProps['items'] = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: <Link to="/">首页</Link>,
    },
    {
      key: 'markets',
      icon: <GlobalOutlined />,
      label: '市场',
      children: [
        {
          key: '/market/cn',
          label: <Link to="/market/cn">A股市场</Link>,
        },
        {
          key: '/market/hk',
          label: <Link to="/market/hk">港股市场</Link>,
        },
        {
          key: '/market/us',
          label: <Link to="/market/us">美股市场</Link>,
        },
      ],
    },
    {
      key: '/watchlist',
      icon: <StarOutlined />,
      label: <Link to="/watchlist">自选股</Link>,
    },
  ]

  const getSelectedKey = () => {
    if (location.pathname === '/') return '/'
    if (location.pathname === '/watchlist') return '/watchlist'
    if (location.pathname.startsWith('/market/')) return location.pathname
    return '/'
  }

  const handleSearch = (value: string) => {
    if (value.trim()) {
      // 简单的搜索逻辑，跳转到股票详情页
      navigate(`/stock/${value.trim()}`)
    }
  }

  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Header className="layout-header">
        <div className="logo">
          <StockOutlined style={{ fontSize: 28, color: '#1890ff' }} />
          <span className="logo-text">微软股票</span>
        </div>
        <div className="header-search">
          <Search
            placeholder="搜索股票代码或名称"
            allowClear
            enterButton={<SearchOutlined />}
            size="large"
            onSearch={handleSearch}
            style={{ width: 400 }}
          />
        </div>
      </Header>
      <AntLayout>
        <Sider
          collapsible
          collapsed={collapsed}
          onCollapse={setCollapsed}
          style={{ background: colorBgContainer }}
          width={220}
        >
          <Menu
            mode="inline"
            selectedKeys={[getSelectedKey()]}
            defaultOpenKeys={['markets']}
            style={{ height: '100%', borderRight: 0 }}
            items={menuItems}
          />
        </Sider>
        <AntLayout style={{ padding: '24px' }}>
          <Content
            className="layout-content"
            style={{
              background: colorBgContainer,
              padding: 24,
              margin: 0,
              minHeight: 280,
            }}
          >
            <Outlet />
          </Content>
        </AntLayout>
      </AntLayout>
    </AntLayout>
  )
}

export default Layout
