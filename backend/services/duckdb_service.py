import duckdb

class DuckDBService:
    def __init__(self, db_path="../steam_warehouse.db"):
        self.db_path = db_path

    def get_top_developers(self):
        query = """
            SELECT d.nombre as developer, SUM(f.owners_numeric) as total_owners, COUNT(f.appid) as num_games
            FROM Fact_Juegos f
            JOIN Dim_Desarrollador d ON f.desarrollador_id = d.id
            GROUP BY d.nombre
            ORDER BY total_owners DESC
            LIMIT 10
        """
        with duckdb.connect(self.db_path, read_only=True) as con:
            return con.execute(query).df().to_dict(orient='records')

    def get_overview_stats(self):
        query = """
            SELECT 
                COUNT(*) as total_games,
                AVG(price) as avg_price,
                SUM(owners_numeric) as total_owners_estimated
            FROM Fact_Juegos
        """
        with duckdb.connect(self.db_path, read_only=True) as con:
            return con.execute(query).df().to_dict(orient='records')[0]
