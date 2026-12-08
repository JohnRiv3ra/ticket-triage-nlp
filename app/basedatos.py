from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from datetime import datetime

motor = create_engine("sqlite:///data/tickets.db")

class Base(DeclarativeBase):
    pass

class TicketDB(Base):
    __tablename__ = "tickets"
    id: Mapped[int] = mapped_column(primary_key=True)
    fecha: Mapped[datetime] = mapped_column(default=datetime.now)
    texto: Mapped[str]
    categoria: Mapped[str]
    categoria_humana: Mapped[str | None]
    prioridad: Mapped[str]
    prioridad_humana: Mapped[str | None] 
    confianza: Mapped[float]
    revision_humana: Mapped[bool]
    

Base.metadata.create_all(motor)
print("Base de datos lista")
