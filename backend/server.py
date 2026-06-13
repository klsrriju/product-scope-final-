from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]

app = FastAPI(title="ProdScope AI API")
api_router = APIRouter(prefix="/api")


class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class IntelSignal(BaseModel):
    id: str
    time: str
    type: str
    title: str
    body: str


class IntelProfile(BaseModel):
    name: str
    tagline: str
    industry: str
    audience: str
    problem: str
    solution: str
    positioning: str
    stage: str


@api_router.get("/")
async def root():
    return {"message": "ProdScope AI · online", "version": "3.1"}


@api_router.get("/health")
async def health():
    return {"status": "ok", "service": "prodscope-ai"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(payload: StatusCheckCreate):
    status_obj = StatusCheck(**payload.model_dump())
    doc = status_obj.model_dump()
    doc["timestamp"] = doc["timestamp"].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    rows = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for r in rows:
        if isinstance(r.get("timestamp"), str):
            r["timestamp"] = datetime.fromisoformat(r["timestamp"])
    return rows


@api_router.get("/intel/profile", response_model=IntelProfile)
async def intel_profile():
    return IntelProfile(
        name="Lumina",
        tagline="Async standups for distributed engineering teams.",
        industry="Developer Tools · Productivity",
        audience="Engineering managers at remote-first Series A→C startups",
        problem="Synchronous standups burn 6–12 hours of dev productivity per week and break deep work.",
        solution="AI-summarized async check-ins that surface blockers, sprint risk, and cross-team dependencies.",
        positioning="The only async standup tool that ships with a built-in engineering intelligence layer.",
        stage="Pre-launch · 4 weeks to GA",
    )


@api_router.get("/intel/feed", response_model=List[IntelSignal])
async def intel_feed(limit: Optional[int] = 20):
    feed = [
        {"id": "i1", "time": "2m", "type": "competitor", "title": "Range shipped 'Async Retro AI'",
         "body": "Detected on changelog.range.co · pressures your differentiator F8."},
        {"id": "i2", "time": "14m", "type": "funding", "title": "Standuply raised undisclosed bridge",
         "body": "Likely product reinvestment. Watch for AI repositioning in 6–8 weeks."},
        {"id": "i3", "time": "47m", "type": "market", "title": "5,200 new dev-tool job posts this week",
         "body": "ICP density up 18% MoM. Outbound window widens."},
        {"id": "i4", "time": "1h", "type": "signal", "title": "New entrant detected: 'Daily.dev for Teams'",
         "body": "YC W26 batch · async retro angle. Low threat for now."},
        {"id": "i5", "time": "3h", "type": "opportunity", "title": "Linear adds public 'sprint health' API",
         "body": "First-mover surface for native integration."},
        {"id": "i6", "time": "5h", "type": "competitor", "title": "Geekbot launches free tier",
         "body": "Pricing pressure on your seed segment."},
        {"id": "i7", "time": "8h", "type": "market", "title": "Gartner: async ops up 34% YoY",
         "body": "Strategic narrative confirmed. Use in launch copy."},
    ]
    return [IntelSignal(**s) for s in feed[:limit]]


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
