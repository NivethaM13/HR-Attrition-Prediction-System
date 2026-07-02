from app.database.database import Base, engine

# Import models so SQLAlchemy registers them
import app.models.role_model
import app.models.user_model
import app.models.session_model

Base.metadata.create_all(bind=engine)

print("Database tables created successfully!")