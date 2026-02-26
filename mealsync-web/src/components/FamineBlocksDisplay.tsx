import { useState } from 'react'
import './FamineBlocksDisplay.css'

interface FamineBlock {
    id: string
    start: string
    end: string
    durationHours: number
    suggestedMealTime: string
}

const FamineBlocksDisplay = () => {
    const [famineBlocks] = useState<FamineBlock[]>([
        {
            id: '1',
            start: '2026-02-16T14:00:00',
            end: '2026-02-16T18:00:00',
            durationHours: 4,
            suggestedMealTime: '2026-02-16T13:40:00'
        },
        {
            id: '2',
            start: '2026-02-17T09:00:00',
            end: '2026-02-17T13:00:00',
            durationHours: 4,
            suggestedMealTime: '2026-02-17T08:40:00'
        }
    ])

    const formatDateTime = (dateString: string) => {
        const date = new Date(dateString)
        return {
            date: date.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' }),
            time: date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
        }
    }

    const getSeverityLevel = (hours: number) => {
        if (hours >= 5) return { level: 'critical', label: '高风险', icon: '🔴' }
        if (hours >= 4) return { level: 'warning', label: '中风险', icon: '🟠' }
        return { level: 'moderate', label: '低风险', icon: '🟡' }
    }

    return (
        <div className="famine-blocks">
            <div className="blocks-header">
                <h2>⚠️ 饥饿块预警</h2>
                <p className="subtitle">我们检测到您日程中的长时间会议时段</p>
            </div>

            {famineBlocks.length === 0 ? (
                <div className="empty-state card">
                    <div className="empty-icon">🎉</div>
                    <h3>太棒了！</h3>
                    <p>未来7天内没有检测到饥饿块</p>
                    <p className="empty-description">
                        您的日程安排合理，有足够的用餐时间
                    </p>
                </div>
            ) : (
                <>
                    <div className="blocks-summary card">
                        <div className="summary-stat">
                            <div className="summary-value">{famineBlocks.length}</div>
                            <div className="summary-label">检测到的饥饿块</div>
                        </div>
                        <div className="summary-stat">
                            <div className="summary-value">
                                {Math.max(...famineBlocks.map(b => b.durationHours))}h
                            </div>
                            <div className="summary-label">最长持续时间</div>
                        </div>
                    </div>

                    <div className="blocks-list">
                        {famineBlocks.map((block) => {
                            const { level, label, icon } = getSeverityLevel(block.durationHours)
                            const startDT = formatDateTime(block.start)
                            const endDT = formatDateTime(block.end)
                            const suggestionDT = formatDateTime(block.suggestedMealTime)

                            return (
                                <div key={block.id} className={`block-card card ${level}`}>
                                    <div className="block-header">
                                        <div className="severity-badge">
                                            <span>{icon}</span>
                                            <span>{label}</span>
                                        </div>
                                        <div className="duration-badge">
                                            {block.durationHours} 小时
                                        </div>
                                    </div>

                                    <div className="block-content">
                                        <div className="time-info">
                                            <div className="time-row">
                                                <span className="time-label">日期</span>
                                                <span className="time-value">{startDT.date}</span>
                                            </div>
                                            <div className="time-row">
                                                <span className="time-label">时间段</span>
                                                <span className="time-value">
                                                    {startDT.time} - {endDT.time}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="suggestion-section">
                                            <div className="suggestion-header">
                                                <span className="suggestion-icon">💡</span>
                                                <span className="suggestion-title">建议用餐时间</span>
                                            </div>
                                            <div className="suggested-time">
                                                {suggestionDT.time}
                                            </div>
                                            <p className="suggestion-note">
                                                在饥饿块开始前20分钟，确保您有足够精力应对密集会议
                                            </p>
                                        </div>

                                        <div className="block-actions">
                                            <button className="btn-primary btn-sm">
                                                🍽️ 查看推荐食物
                                            </button>
                                            <button className="btn-secondary btn-sm">
                                                ⏰ 设置提醒
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    {/* 优化建议 */}
                    <div className="optimization-tips card">
                        <h3>🎯 优化建议</h3>
                        <ul className="tips-list">
                            <li>考虑在长会议间隙安排5-10分钟的快速用餐时间</li>
                            <li>尝试将非紧急会议移至其他时段，创造更多用餐窗口</li>
                            <li>使用"勿扰模式豁免"功能，确保不会错过用餐提醒</li>
                        </ul>
                    </div>
                </>
            )}
        </div>
    )
}

export default FamineBlocksDisplay
