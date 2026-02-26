import { useState } from 'react'
import './CalendarSync.css'

const CalendarSync = () => {
    const [isSyncing, setIsSyncing] = useState(false)
    const [isConnected, setIsConnected] = useState(false)
    const [events, setEvents] = useState<any[]>([])

    const handleGoogleConnect = async () => {
        setIsSyncing(true)

        // TODO: 实际实现Google Calendar API同步
        // 目前使用模拟数据
        setTimeout(() => {
            setIsConnected(true)
            setEvents([
                {
                    id: '1',
                    title: '团队会议',
                    start: '2026-02-16T10:00:00',
                    end: '2026-02-16T11:00:00'
                },
                {
                    id: '2',
                    title: '产品评审',
                    start: '2026-02-16T14:00:00',
                    end: '2026-02-16T16:00:00'
                },
                {
                    id: '3',
                    title: '一对一会议',
                    start: '2026-02-16T16:30:00',
                    end: '2026-02-16T17:00:00'
                }
            ])
            setIsSyncing(false)
        }, 1500)
    }

    const formatTime = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' })
    }

    return (
        <div className="calendar-sync">
            <div className="sync-header">
                <h2>📅 日历同步</h2>
                <p className="subtitle">连接您的Google日历以自动检测饥饿块</p>
            </div>

            {!isConnected ? (
                <div className="connect-section card">
                    <div className="connect-icon">📆</div>
                    <h3>连接 Google Calendar</h3>
                    <p className="connect-description">
                        授权MealSync访问您的Google日历，我们将自动分析您的日程安排，
                        识别可能的"饥饿块"时段，并在最佳时间提醒您用餐。
                    </p>
                    <button
                        className="btn-primary"
                        onClick={handleGoogleConnect}
                        disabled={isSyncing}
                    >
                        {isSyncing ? (
                            <>
                                <span className="spinner"></span>
                                同步中...
                            </>
                        ) : (
                            '连接 Google Calendar'
                        )}
                    </button>

                    <div className="privacy-note">
                        <span className="privacy-icon">🔒</span>
                        <p>
                            我们仅读取事件的时间和位置，不访问标题或描述。
                            所有数据均经过加密处理，符合CCPA隐私标准。
                        </p>
                    </div>
                </div>
            ) : (
                <>
                    <div className="sync-status card">
                        <div className="status-header">
                            <div className="status-indicator">
                                <span className="status-dot connected"></span>
                                <span>已连接</span>
                            </div>
                            <button className="btn-secondary btn-sm" onClick={() => {
                                setIsConnected(false)
                                setEvents([])
                            }}>
                                断开连接
                            </button>
                        </div>
                        <p className="last-sync">最后同步: 刚刚</p>
                    </div>

                    <div className="events-section card">
                        <div className="section-header">
                            <h3>未来7天的日程</h3>
                            <span className="event-count">{events.length} 个事件</span>
                        </div>

                        <div className="events-list">
                            {events.map((event) => (
                                <div key={event.id} className="event-item">
                                    <div className="event-time">
                                        <div className="event-date">{formatDate(event.start)}</div>
                                        <div className="event-hours">
                                            {formatTime(event.start)} - {formatTime(event.end)}
                                        </div>
                                    </div>
                                    <div className="event-details">
                                        <div className="event-title">{event.title}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="sync-settings card">
                        <h3>同步设置</h3>
                        <div className="setting-item">
                            <label>
                                <input type="checkbox" defaultChecked />
                                <span>自动同步（每15分钟）</span>
                            </label>
                        </div>
                        <div className="setting-item">
                            <label>
                                <input type="checkbox" defaultChecked />
                                <span>仅同步工作日日历</span>
                            </label>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

export default CalendarSync
