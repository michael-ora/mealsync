import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useUserStore } from '../store/userStore'
import Dashboard from '../components/Dashboard'
import CalendarSync from '../components/CalendarSync'
import FamineBlocksDisplay from '../components/FamineBlocksDisplay'
import './Home.css'

const Home = () => {
    const { user, logout } = useUserStore()
    const [activeTab, setActiveTab] = useState<'dashboard' | 'calendar' | 'famine'>('dashboard')

    return (
        <div className="home-container">
            {/* 顶部导航栏 */}
            <header className="header">
                <div className="header-content">
                    <div className="logo">
                        <h2>🍽️ MealSync</h2>
                    </div>
                    <nav className="nav">
                        <span className="user-email">{user?.email}</span>
                        <Link to="/settings" className="link-button">设置</Link>
                        <button onClick={logout} className="btn-secondary btn-sm">登出</button>
                    </nav>
                </div>
            </header>

            {/* 主内容区 */}
            <main className="main-content">
                {/* 标签页切换 */}
                <div className="tabs">
                    <button
                        className={`tab ${activeTab === 'dashboard' ? 'active' : ''}`}
                        onClick={() => setActiveTab('dashboard')}
                    >
                        📊 仪表板
                    </button>
                    <button
                        className={`tab ${activeTab === 'calendar' ? 'active' : ''}`}
                        onClick={() => setActiveTab('calendar')}
                    >
                        📅 日历同步
                    </button>
                    <button
                        className={`tab ${activeTab === 'famine' ? 'active' : ''}`}
                        onClick={() => setActiveTab('famine')}
                    >
                        ⚠️ 饥饿块预警
                    </button>
                </div>

                {/* 标签页内容 */}
                <div className="tab-content">
                    {activeTab === 'dashboard' && <Dashboard />}
                    {activeTab === 'calendar' && <CalendarSync />}
                    {activeTab === 'famine' && <FamineBlocksDisplay />}
                </div>
            </main>
        </div>
    )
}

export default Home
