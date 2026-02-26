from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app import models, schemas
from typing import List

router = APIRouter()

@router.get("/", response_model=List[schemas.MealResponse])
async def get_meals(user_id: str, db: Session = Depends(get_db)):
    """获取用户的用餐记录"""
    meals = db.query(models.Meal).filter(
        models.Meal.user_id == user_id
    ).order_by(models.Meal.created_at.desc()).limit(20).all()
    return meals

@router.post("/", response_model=schemas.MealResponse)
async def create_meal(meal: schemas.MealCreate, user_id: str, db: Session = Depends(get_db)):
    """记录用餐"""
    db_meal = models.Meal(**meal.dict(), user_id=user_id)
    db.add(db_meal)
    db.commit()
    db.refresh(db_meal)
    return db_meal
