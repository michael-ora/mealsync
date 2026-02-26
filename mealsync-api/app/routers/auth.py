from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app import models, schemas

router = APIRouter()

@app.post("/login")
async def login(email: str, db: Session = Depends(get_db)):
    """模拟登录（实际应用需实现OAuth）"""
    # 查找或创建用户
    user = db.query(models.User).filter(models.User.email == email).first()
    if not user:
        user = models.User(email=email)
        db.add(user)
        db.commit()
        db.refresh(user)
    
    return {
        "user": {
            "id": user.id,
            "email": user.email,
            "dietary_preference": user.dietary_preference
        },
        "access_token": "mock_token_" + user.id,
        "token_type": "bearer"
    }

@router.get("/me")
async def get_current_user(db: Session = Depends(get_db)):
    """获取当前用户信息（简化版）"""
    # TODO: 实现实际的JWT验证
    return {"message": "需要实现JWT认证"}
