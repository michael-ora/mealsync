from sqlalchemy import Column, String, DateTime, Integer, Boolean, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid

from app.database import Base

def generate_uuid():
    """生成UUID字符串"""
    return str(uuid.uuid4())

class User(Base):
    """用户模型"""
    __tablename__ = "users"
    
    id = Column(String, primary_key=True, default=generate_uuid)
    email = Column(String, unique=True, nullable=False, index=True)
    google_token = Column(Text, nullable=True)  # 加密存储
    dietary_preference = Column(String, default="none")  # 'vegetarian', 'keto', 'none'
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # 关系
    calendar_events = relationship("CalendarEvent", back_populates="user", cascade="all, delete-orphan")
    famine_blocks = relationship("FamineBlock", back_populates="user", cascade="all, delete-orphan")
    meals = relationship("Meal", back_populates="user", cascade="all, delete-orphan")

class CalendarEvent(Base):
    """日历事件模型"""
    __tablename__ = "calendar_events"
    
    id = Column(String, primary_key=True, default=generate_uuid)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    event_start = Column(DateTime, nullable=False)
    event_end = Column(DateTime, nullable=False)
    location = Column(String, nullable=True)
    synced_at = Column(DateTime, default=datetime.utcnow)
    
    # 关系
    user = relationship("User", back_populates="calendar_events")

class FamineBlock(Base):
    """饥饿块模型"""
    __tablename__ = "famine_blocks"
    
    id = Column(String, primary_key=True, default=generate_uuid)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    block_start = Column(DateTime, nullable=False)
    block_end = Column(DateTime, nullable=False)
    suggested_meal_time = Column(DateTime, nullable=True)
    alert_scheduled = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # 关系
    user = relationship("User", back_populates="famine_blocks")

class Meal(Base):
    """用餐记录模型"""
    __tablename__ = "meals"
    
    id = Column(String, primary_key=True, default=generate_uuid)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    alert_time = Column(DateTime, nullable=True)  # 提醒时间
    actual_meal_time = Column(DateTime, nullable=True)  # 实际用餐时间
    meal_type = Column(String, nullable=True)  # 'breakfast', 'lunch', 'dinner'
    food_item = Column(String, nullable=True)  # 选择的食物
    calories = Column(Integer, nullable=True)
    is_on_time = Column(Boolean, nullable=True)  # 是否准时
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # 关系
    user = relationship("User", back_populates="meals")
