from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session

import models, schemas
from db import SessionLocal, engine

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Blood Pressure Backend")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def root():
    return {"status": "BP Backend running clean 🫀"}

# ➕ Add BP reading
@app.post("/bp", response_model=schemas.BPResponse)
def add_bp(reading: schemas.BPCreate, db: Session = Depends(get_db)):
    new_reading = models.BPReading(
        systolic=reading.systolic,
        diastolic=reading.diastolic,
        pulse=reading.pulse
    )

    db.add(new_reading)
    db.commit()
    db.refresh(new_reading)
    return new_reading

# 📜 Get BP history
@app.get("/bp", response_model=list[schemas.BPResponse])
def get_bp_history(db: Session = Depends(get_db)):
    return db.query(models.BPReading)\
             .order_by(models.BPReading.created_at.desc())\
             .all()
