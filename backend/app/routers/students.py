from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from backend.app.database import get_db
from backend.app.models.student import Student
from backend.app.schemas.student import StudentCreate, StudentResponse
from backend.app.security.password import hash_password


router = APIRouter(
    prefix="/students",
    tags=["Students"]
)


@router.post(
    "/register",
    response_model=StudentResponse,
    status_code=status.HTTP_201_CREATED
)
def register_student(
    student_data: StudentCreate,
    db: Session = Depends(get_db)
):
    existing_student = db.scalar(
        select(Student).where(Student.email == student_data.email)
    )

    if existing_student:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists."
        )

    new_student = Student(
        full_name=student_data.full_name,
        email=student_data.email,
        hashed_password=hash_password(student_data.password)
    )

    db.add(new_student)
    db.commit()
    db.refresh(new_student)

    return new_student