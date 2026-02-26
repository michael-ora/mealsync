from fastapi import APIRouter

router = APIRouter()

# 简化的食物数据库
FOOD_DATABASE = [
    {
        "id": "1",
        "name": "墨西哥鸡肉卷",
        "restaurant": "Chipotle",
        "calories": 450,
        "protein": 32,
        "carbs": 45,
        "fat": 15,
        "tags": ["high_protein"],
        "price": 11.50
    },
    {
        "id": "2",
        "name": "凯撒素食沙拉",
        "restaurant": "Sweetgreen",
        "calories": 320,
        "protein": 12,
        "carbs": 28,
        "fat": 18,
        "tags": ["vegetarian", "low_calorie"],
        "price": 13.00
    },
    {
        "id": "3",
        "name": "寿司套餐",
        "restaurant": "Local Sushi",
        "calories": 520,
        "protein": 28,
        "carbs": 65,
        "fat": 12,
        "tags": ["high_protein"],
        "price": 16.00
    }
]

@router.get("/")
async def get_recommendations(dietary_preference: str = "none"):
    """获取食物推荐"""
    filtered = FOOD_DATABASE.copy()
    
    if dietary_preference == "vegetarian":
        filtered = [f for f in filtered if "vegetarian" in f.get("tags", [])]
    elif dietary_preference == "keto":
        filtered = [f for f in filtered if f["carbs"] < 20]
    
    # 按蛋白质含量排序
    filtered.sort(key=lambda x: x["protein"], reverse=True)
    
    return filtered[:3]
