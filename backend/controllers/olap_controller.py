from fastapi import APIRouter, HTTPException
from services.duckdb_service import DuckDBService

router = APIRouter(tags=["OLAP Data Warehouse"])
db_service = DuckDBService()

@router.get("/stats/developers")
def get_top_developers():
    try:
        data = db_service.get_top_developers()
        return {"data": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/stats/overview")
def get_warehouse_overview():
    try:
        data = db_service.get_overview_stats()
        return {"data": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
