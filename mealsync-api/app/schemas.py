from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

# 用户相关Schema
class UserBase(BaseModel):
    email: EmailStr
    dietary_preference: Optional[str] = "none"

class UserCreate(UserBase):
    pass

class UserResponse(UserBase):
    id: str
    created_at: datetime
    
    class Config:
        from_attributes = True

# 日历事件Schema
class CalendarEventBase(BaseModel):
    event_start: datetime
    event_end: datetime
    location: Optional[str] = None

class CalendarEventCreate(CalendarEventBase):
    pass

class CalendarEventResponse(CalendarEventBase):
    id: str
    user_id: str
    synced_at: datetime
    
    class Config:
        from_attributes = True

# 饥饿块Schema
class FamineBlockBase(BaseModel):
    block_start: datetime
    block_end: datetime
    suggested_meal_time: Optional[datetime] = None

class FamineBlockResponse(FamineBlockBase):
    id: str
    user_id: str
    alert_scheduled: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

# 用餐记录Schema
class MealBase(BaseModel):
    meal_type: Optional[str] = None
    food_item: Optional[str] = None
    calories: Optional[int] = None

class MealCreate(MealBase):
    alert_time: Optional[datetime] = None
    actual_meal_time: Optional[datetime] = None

class MealResponse(MealBase):
    id: str
    user_id: str
    alert_time: Optional[datetime]
    actual_meal_time: Optional[datetime]
    is_on_time: Optional[bool]
    created_at: datetime
    
    class Config:
        from_attributes = True

# 认证相关Schema
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None
