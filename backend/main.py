from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from controllers import ml_controller, olap_controller

app = FastAPI(
    title="Steam Games Data Mining API",
    description="API Full Stack con ML y DuckDB OLAP",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "ok", "message": "API de Steam activa. Revisa /docs para Swagger"}

app.include_router(ml_controller.router, prefix="/api/ml")
app.include_router(olap_controller.router, prefix="/api/olap")
