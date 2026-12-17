from fastapi import FastAPI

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


@app.get("/health")
async def health_check():
    return {
        "status": "healthy"
    }