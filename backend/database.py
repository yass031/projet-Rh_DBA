import oracledb
from dotenv import load_dotenv
import os

load_dotenv()

class Database:
    def __init__(self):
        self.user = os.getenv("DB_USER")
        self.password = os.getenv("DB_PASSWORD")
        self.host = os.getenv("DB_HOST")
        self.port = os.getenv("DB_PORT")
        self.service = os.getenv("DB_SERVICE")
        self.pool = None
    
    def connect(self):
        dsn = f"{self.host}:{self.port}/{self.service}"
        self.pool = oracledb.create_pool(
            user=self.user,
            password=self.password,
            dsn=dsn,
            min=1,
            max=5,
            increment=1
        )
    
    def get_connection(self):
        if not self.pool:
            self.connect()
        return self.pool.acquire()
    
    def release_connection(self, connection):
        self.pool.release(connection)

db = Database()
