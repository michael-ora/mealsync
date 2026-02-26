import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import './Dashboard.css'

// 模拟MPR数据
const generateMockData = () => {
    const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
    return days.map((day, index) => ({
        day,
        mpr: Math.floor(Math.random() * 30 + 65), // 65-95之间的随机值
        target: 75
    }))
}

const Dashboard = () => {
    const [mprData, setMprData] = useState(generateMockData())
    const [weeklyMPR, setWeeklyMPR] = useState(0)
    const [totalMeals, setTotalMeals] = useState(0)
    const [onTimeMeals, setOnTimeMeals] = useState(0)

    useEffect(() => {
        // 计算本周MPR
        const avgMPR = Math.floor(mprData.reduce((sum, d) => sum + d.mpr, 0) / mprData.length)
        setWeeklyMPR(avgMPR)

        // 模拟数据
        setTotalMeals(21)
        setOnTimeMeals(18)
    }, [mprData])

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h2>📊 用餐准时率仪表板</h2>
                <p className="subtitle">追踪您的用餐健康习惯</p>
            </div>

            {/* 统计卡片 */}
            <div className="stats-grid">
                <div className="stat-card card">
                    <div className="stat-icon">🎯</div>
                    <div className="stat-content">
                        <div className="stat-value">{weeklyMPR}%</div>
                        <div className="stat-label">本周 MPR</div>
                    </div>
                    <div className={`stat-trend ${weeklyMPR >= 75 ? 'positive' : 'neutral'}`}>
                        {weeklyMPR >= 75 ? '✅ 达标' : '⚠️ 待提升'}
                    </div>
                </div>

                <div className="stat-card card">
                    <div className="stat-icon">🍽️</div>
                    <div className="stat-content">
                        <div className="stat-value">{onTimeMeals}/{totalMeals}</div>
                        <div className="stat-label">准时用餐</div>
                    </div>
                </div>

                <div className="stat-card card">
                    <div className="stat-icon">⏱️</div>
                    <div className="stat-content">
                        <div className="stat-value">22 分钟</div>
                        <div className="stat-label">平均 TTT</div>
                    </div>
                </div>

                <div className="stat-card card">
                    <div className="stat-icon">🔥</div>
                    <div className="stat-content">
                        <div className="stat-value">7 天</div>
                        <div className="stat-label">连续记录</div>
                    </div>
                </div>
            </div>

            {/* MPR趋势图 */}
            <div className="chart-container card">
                <h3>本周 MPR 趋势</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={mprData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-200)" />
                        <XAxis
                            dataKey="day"
                            stroke="var(--gray-600)"
                            style={{ fontSize: '0.875rem' }}
                        />
                        <YAxis
                            domain={[0, 100]}
                            stroke="var(--gray-600)"
                            style={{ fontSize: '0.875rem' }}
                        />
                        <Tooltip
                            contentStyle={{
                                background: 'white',
                                border: '1px solid var(--gray-200)',
                                borderRadius: 'var(--radius-md)'
                            }}
                        />
                        <Legend />
                        <Line
                            type="monotone"
                            dataKey="mpr"
                            stroke="var(--primary)"
                            strokeWidth={3}
                            name="MPR (%)"
                            dot={{ fill: 'var(--primary)', r: 5 }}
                        />
                        <Line
                            type="monotone"
                            dataKey="target"
                            stroke="var(--success)"
                            strokeWidth={2}
                            strokeDasharray="5 5"
                            name="目标 (75%)"
                            dot={false}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* 最近用餐记录 */}
            <div className="recent-meals card">
                <h3>最近用餐记录</h3>
                <div className="meals-list">
                    <div className="meal-item">
                        <span className="meal-time">今天 12:30</span>
                        <span className="meal-name">墨西哥鸡肉卷</span>
                        <span className="meal-status on-time">✅ 准时</span>
                    </div>
                    <div className="meal-item">
                        <span className="meal-time">今天 08:15</span>
                        <span className="meal-name">燕麦粥 + 水果</span>
                        <span className="meal-status on-time">✅ 准时</span>
                    </div>
                    <div className="meal-item">
                        <span className="meal-time">昨天 18:45</span>
                        <span className="meal-name">凯撒沙拉</span>
                        <span className="meal-status late">⚠️ 延迟</span>
                    </div>
                </div>
            </div>

            {/* 洞察卡片 */}
            <div className="insights card">
                <h3>💡 智能洞察</h3>
                <div className="insight-item">
                    <p>您的周四 MPR 下降至 70%，原因是下午会议密度增加了 22%</p>
                    <button className="btn-secondary btn-sm">查看详情</button>
                </div>
                <div className="insight-item">
                    <p>建议在周四设置更激进的提醒级别以提高准时率</p>
                    <button className="btn-primary btn-sm">应用建议</button>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
