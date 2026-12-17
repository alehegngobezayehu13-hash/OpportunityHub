from fastapi import FastAPI

from backend.app.routers.health import router as health_router
from backend.app.routers.students import router as students_router


app = FastAPI(
    title="OpportunityHub API",
    description="Backend API for the OpportunityHub platform.",
    version="0.1.0"
)


@app.get("/")
async def root():
    return {
        "message": "Welcome to OpportunityHub API"
    }


app.include_router(health_router)
app.include_router(students_router)