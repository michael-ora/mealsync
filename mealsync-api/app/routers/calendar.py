from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app import models, schemas
from typing import List

router = APIRouter()

@router.get("/events", response_model=List[schemas.CalendarEventResponse])
async def get_calendar_events(user_id: str, db: Session = Depends(get_db)):
    """获取用户的日历事件"""
    events = db.query(models.CalendarEvent).filter(
        models.CalendarEvent.user_id == user_id
    ).all()
    return events

@router.post("/sync")
async def sync_calendar(user_id: str, db: Session = Depends(get_db)):
    """同步Google Calendar（待实现）"""
    return {"message": "日历同步功能待实现"}
