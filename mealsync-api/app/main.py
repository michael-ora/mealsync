from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

from app.database import engine, Base
from app.routers import auth, calendar, meals, recommendations

# 加载环境变量
load_dotenv()

# 创建数据库表
Base.metadata.create_all(bind=engine)

# 创建FastAPI应用
app = FastAPI(
    title="MealSync API",
    description="AI驱动的用餐时间管理API",
    version="0.1.0"
)

# 配置CORS
origins = os.getenv("CORS_ORIGINS", "").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 注册路由
app.include_router(auth.router, prefix="/api/auth", tags=["认证"])
app.include_router(calendar.router, prefix="/api/calendar", tags=["日历"])
app.include_router(meals.router, prefix="/api/meals", tags=["用餐记录"])
app.include_router(recommendations.router, prefix="/api/recommendations", tags=["推荐"])

@app.get("/")
async def root():
    """API根端点"""
    return {
        "message": "欢迎使用 MealSync API",
        "version": "0.1.0",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    """健康检查端点"""
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    host = os.getenv("API_HOST", "0.0.0.0")
    port = int(os.getenv("API_PORT", 8000))
    uvicorn.run("main:app", host=host, port=port, reload=True)
