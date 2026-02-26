# MealSync 测试指南

本指南将帮助您完成环境安装、项目启动和功能测试。

---

## 📋 测试前准备

### 第一步：安装 Node.js（前端需要）

1. **下载 Node.js**
   - 访问：https://nodejs.org/
   - 下载 LTS（长期支持）版本，建议 v18 或更高
   - Windows推荐下载 `.msi` 安装包

2. **安装 Node.js**
   - 运行下载的安装程序
   - 勾选"Automatically install necessary tools"
   - 完成安装后重启命令行

3. **验证安装**
   ```powershell
   node --version
   # 应显示: v18.x.x 或更高
   
   npm --version
   # 应显示: 9.x.x 或更高
   ```

### 第二步：安装 Python（后端需要）

1. **下载 Python**
   - 访问：https://www.python.org/downloads/
   - 下载 Python 3.11 或更高版本

2. **安装 Python**
   - ⚠️ **重要**：勾选 "Add Python to PATH"
   - 选择 "Install Now"
   - 完成安装后重启命令行

3. **验证安装**
   ```powershell
   python --version
   # 应显示: Python 3.11.x 或更高
   
   pip --version
   # 应显示: pip 23.x.x 或更高
   ```

4. **（推荐）安装 uv 包管理器**
   ```powershell
   # Windows PowerShell（以管理员运行）
   powershell -c "irm https://astral.sh/uv/install.ps1 | iex"
   
   # 验证安装
   uv --version
   ```

---

## 🚀 启动项目

### 方式一：分别启动前后端（推荐）

#### 启动后端 API

```powershell
# 1. 进入后端目录
cd C:\Users\xulin\.gemini\mealsync\mealsync-api

# 2. 创建环境变量文件
copy .env.example .env

# 3. 安装Python依赖
# 使用 uv (推荐)
uv pip install -r requirements.txt

# 或使用 pip
pip install -r requirements.txt

# 4. 启动API服务器
uv run python app/main.py
# 或
python app/main.py

# ✅ 成功启动后会显示:
# INFO:     Uvicorn running on http://0.0.0.0:8000
```

**API文档访问**：http://localhost:8000/docs

#### 启动前端应用

**打开新的命令行窗口**：

```powershell
# 1. 进入前端目录
cd C:\Users\xulin\.gemini\mealsync\mealsync-web

# 2. 安装依赖（首次运行需要）
npm install

# 3. 启动开发服务器
npm run dev

# ✅ 成功启动后会显示:
# VITE v5.x.x ready in xxx ms
# ➜  Local:   http://localhost:3000/
```

**应用访问**：http://localhost:3000

---

## 🧪 功能测试清单

### 测试1：登录功能

**目标**：验证用户登录流程

**步骤**：
1. 访问 http://localhost:3000
2. 应该看到登录页面（紫色渐变背景）
3. 点击"使用 Google 账户登录"按钮
4. 等待1秒（模拟登录）
5. ✅ **预期结果**：跳转到主页，显示用户邮箱

**可能的问题**：
- ❌ 如果一直显示加载动画，检查浏览器控制台错误
- ❌ 如果按钮无反应，清除浏览器缓存后重试

---

### 测试2：Dashboard（仪表板）

**目标**：验证MPR数据展示

**步骤**：
1. 登录后，默认显示"📊 仪表板"标签页
2. 检查以下内容是否正确显示：
   - ✅ 本周MPR百分比卡片
   - ✅ 准时用餐统计（18/21）
   - ✅ 平均TTT（22分钟）
   - ✅ 连续记录天数（7天）
   - ✅ MPR趋势折线图（7天数据）
   - ✅ 最近用餐记录列表

**验证点**：
- 图表应该可以交互（鼠标悬停显示详细数据）
- 趋势线应该平滑连接
- 目标线（75%）应该显示为虚线

**截图对比**：
```
预期效果：
- 卡片有阴影和圆角
- 数据清晰可读
- 颜色和谐（紫色主题）
```

---

### 测试3：日历同步

**目标**：验证日历连接和事件显示

**步骤**：
1. 点击顶部"📅 日历同步"标签页
2. 应该看到"连接 Google Calendar"界面
3. 点击"连接 Google Calendar"按钮
4. 等待1.5秒（模拟同步）
5. ✅ **预期结果**：
   - 显示"已连接"状态（绿色指示点）
   - 显示最后同步时间"刚刚"
   - 显示3个模拟日历事件：
     * 团队会议（10:00-11:00）
     * 产品评审（14:00-16:00）
     * 一对一会议（16:30-17:00）

**交互测试**：
- 鼠标悬停在事件上，背景应该变色
- 点击"断开连接"，应该返回连接界面

---

### 测试4：饥饿块预警

**目标**：验证饥饿块检测展示

**步骤**：
1. 点击"⚠️ 饥饿块预警"标签页
2. ✅ **预期结果**：
   - 显示统计汇总（2个饥饿块检测到）
   - 显示最长持续时间（4小时）
   - 显示两个饥饿块卡片：
     * 第一个：2026-02-16, 14:00-18:00（4小时）
     * 第二个：2026-02-17, 09:00-13:00（4小时）

**验证点**：
- 每个卡片应该显示：
  - 风险级别徽章（🟠 中风险）
  - 日期和时间段
  - 💡 建议用餐时间（在饥饿块前20分钟）
  - 两个操作按钮：
    * "🍽️ 查看推荐食物"
    * "⏰ 设置提醒"

**颜色验证**：
- 中风险（4小时）应该显示橙色左边框
- 建议用餐时间区域应该有淡紫色背景

---

### 测试5：设置页面

**目标**：验证个人设置功能

**步骤**：
1. 点击顶部导航栏的"设置"链接
2. ✅ **预期结果**：
   - 显示个人信息（邮箱、用户ID）
   - 显示饮食偏好选项：
     * 无限制（默认选中）
     * 素食
     * 生酮
   - 显示通知设置：
     * 启用提醒通知（默认开启）
     * 提前提醒时间（默认20分钟）

**交互测试**：
- 切换饮食偏好，选项应该正确切换
- 修改提醒时间，输入框应该可用
- 点击"保存设置"按钮（目前无实际功能，但应该可点击）

---

### 测试6：响应式设计（移动端）

**目标**：验证在不同屏幕尺寸下的显示

**步骤**：
1. 在Chrome浏览器中按 `F12` 打开开发者工具
2. 点击"Toggle device toolbar"图标（或按 `Ctrl+Shift+M`）
3. 选择不同设备预设：
   - iPhone 12 Pro (390px)
   - iPad (768px)
   - Desktop (1920px)

**验证点**：
- 📱 **移动端**（< 768px）：
  - 导航栏应该垂直排列
  - 统计卡片应该2列显示
  - 标签页应该可以横向滚动
  
- 💻 **桌面端**（≥ 768px）：
  - 导航栏水平排列
  - 统计卡片4列显示
  - 所有内容居中，最大宽度1200px

---

## 🔧 后端API测试

### 使用Swagger UI测试

1. **访问API文档**
   - 地址：http://localhost:8000/docs
   - 应该看到自动生成的API文档

2. **测试健康检查端点**
   - 找到 `GET /health`
   - 点击"Try it out"
   - 点击"Execute"
   - ✅ **预期响应**：
     ```json
     {
       "status": "healthy"
     }
     ```

3. **测试推荐端点**
   - 找到 `GET /api/recommendations/`
   - 点击"Try it out"
   - 设置 `dietary_preference` 为 `vegetarian`
   - 点击"Execute"
   - ✅ **预期响应**：返回素食食物推荐列表

4. **测试数据库**
   - 找到 `POST /api/meals/`
   - 点击"Try it out"
   - 填写请求体：
     ```json
     {
       "meal_type": "lunch",
       "food_item": "墨西哥卷",
       "calories": 450
     }
     ```
   - 设置 `user_id` 为 `test-user-123`
   - 点击"Execute"
   - ✅ **预期响应**：返回创建的用餐记录

### 使用命令行测试（可选）

```powershell
# 测试健康检查
curl http://localhost:8000/health

# 测试推荐API
curl "http://localhost:8000/api/recommendations/?dietary_preference=vegetarian"

# 测试创建用餐记录（需要安装curl或使用PowerShell的Invoke-WebRequest）
Invoke-WebRequest -Uri "http://localhost:8000/api/meals/?user_id=test-123" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"meal_type":"lunch","food_item":"沙拉","calories":320}'
```

---

## 🐛 常见问题排查

### 问题1：`npm install` 失败

**错误信息**：`network timeout` 或 `ENOTFOUND`

**解决方案**：
```powershell
# 切换npm镜像源到淘宝
npm config set registry https://registry.npmmirror.com

# 重新安装
npm install
```

### 问题2：端口被占用

**错误信息**：`Port 3000 is already in use`

**解决方案**：
```powershell
# 查找占用端口的进程
netstat -ano | findstr :3000

# 结束进程（替换PID为上面查到的进程ID）
taskkill /PID [PID] /F

# 或者修改端口（编辑 vite.config.ts）
# server: { port: 3001 }
```

### 问题3：Python依赖安装失败

**错误信息**：`error: Microsoft Visual C++ 14.0 is required`

**解决方案**：
```powershell
# 安装Microsoft C++ Build Tools
# 下载: https://visualstudio.microsoft.com/visual-cpp-build-tools/
# 或使用预编译的wheel包

# 使用uv可以避免此问题
uv pip install -r requirements.txt
```

### 问题4：CORS错误

**错误信息**：浏览器控制台显示 `Access to fetch at 'http://localhost:8000' ... has been blocked by CORS policy`

**解决方案**：
1. 确保后端正在运行
2. 检查 `mealsync-api/.env` 文件中的 `CORS_ORIGINS` 设置：
   ```
   CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
   ```

### 问题5：数据库文件权限错误

**错误信息**：`PermissionError: [Errno 13] Permission denied: 'mealsync.db'`

**解决方案**：
```powershell
# 删除现有数据库文件并重新启动
cd mealsync-api
Remove-Item mealsync.db -ErrorAction SilentlyContinue
python app/main.py
```

---

## 📊 测试检查表

完成以下所有测试后，项目基础功能验证完成：

- [ ] Node.js 和 Python 环境已安装
- [ ] 前端依赖安装成功（`npm install`）
- [ ] 后端依赖安装成功（`pip install`）
- [ ] 后端API启动成功（http://localhost:8000/docs 可访问）
- [ ] 前端应用启动成功（http://localhost:3000 可访问）
- [ ] 登录功能正常
- [ ] Dashboard显示正确
- [ ] 日历同步功能正常
- [ ] 饥饿块预警显示正确
- [ ] 设置页面可访问
- [ ] 响应式设计在移动端和桌面端都正常
- [ ] API端点测试通过（至少测试2个端点）

---

## 🎯 下一步：功能开发测试

完成基础测试后，可以开始开发和测试真实功能：

1. **Google Calendar集成测试**
   - 获取OAuth凭据
   - 测试授权流程
   - 验证日历事件同步

2. **饥饿块检测算法测试**
   - 创建测试用例（不同的日历场景）
   - 验证检测准确率
   - 边缘案例测试

3. **端到端测试**
   - 完整用户流程测试
   - 性能测试（加载时间）
   - 跨浏览器测试

---

## 📝 测试记录模板

建议创建测试记录以追踪问题：

```
测试日期: 2026-02-16
测试人员: [姓名]
浏览器: Chrome 120
操作系统: Windows 11

测试结果:
✅ 登录功能 - 通过
✅ Dashboard - 通过
❌ 日历同步 - 失败（错误：CORS）
解决方案：修改.env配置后重试，已通过

备注：
- 响应速度快
- UI美观
- 建议优化移动端导航栏
```

---

**测试愉快！如有问题，请参考"常见问题排查"部分或查看项目README。**
