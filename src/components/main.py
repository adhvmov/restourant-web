from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
import uvicorn 

app = FastAPI()

# إعداد CORS للسماح بالطلبات من تطبيق الويب الخاص بك
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # في الإنتاج، حدد الأصول المسموح بها
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# نقطة النهاية لتلقي الطلبات
@app.post("/api/orders")
async def create_order(request: Request):
    try:
        data = await request.json()  # استخدام await هنا ضروري
        
        print(data)
        return {"status": "success", "data": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"حدث خطأ في المخدم: {str(e)}")

# نقطة نهاية بسيطة لاختبار حالة الخادم
@app.get("/api/ping")
def ping():
    return {"message": "الخادم يعمل"}

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)
