import { useUserStore } from '../store/userStore'
import './Settings.css'

const Settings = () => {
    const { user } = useUserStore()

    return (
        <div className="settings-container">
            <div className="settings-content">
                <h1>设置</h1>

                <section className="settings-section card">
                    <h3>个人信息</h3>
                    <div className="info-grid">
                        <div className="info-item">
                            <label>邮箱</label>
                            <p>{user?.email}</p>
                        </div>
                        <div className="info-item">
                            <label>用户ID</label>
                            <p className="text-mono">{user?.id}</p>
                        </div>
                    </div>
                </section>

                <section className="settings-section card">
                    <h3>饮食偏好</h3>
                    <p className="section-description">
                        设置您的饮食偏好以获得更精准的食物推荐
                    </p>
                    <div className="preference-options">
                        <label className="radio-option">
                            <input type="radio" name="diet" value="none" defaultChecked />
                            <span>无限制</span>
                        </label>
                        <label className="radio-option">
                            <input type="radio" name="diet" value="vegetarian" />
                            <span>素食</span>
                        </label>
                        <label className="radio-option">
                            <input type="radio" name="diet" value="keto" />
                            <span>生酮</span>
                        </label>
                    </div>
                </section>

                <section className="settings-section card">
                    <h3>通知设置</h3>
                    <div className="toggle-options">
                        <label className="toggle-option">
                            <span>启用提醒通知</span>
                            <input type="checkbox" defaultChecked />
                        </label>
                        <label className="toggle-option">
                            <span>提前提醒时间（分钟）</span>
                            <input type="number" defaultValue={20} min={5} max={60} />
                        </label>
                    </div>
                </section>

                <div className="actions">
                    <button className="btn-primary">保存设置</button>
                </div>
            </div>
        </div>
    )
}

export default Settings
