from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from backend.app.database import get_db
from backend.app.models.student import Student
from backend.app.schemas.student import StudentCreate, StudentResponse
from backend.app.security.password import hash_password

from backend.app.schemas.student import StudentLogin, TokenResponse
from backend.app.security.password import verify_password
from backend.app.core.security import create_access_token

from backend.app.core.dependencies import get_current_student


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

@router.post("/login", response_model=TokenResponse)
def login_student(
    login_data: StudentLogin,
    db: Session = Depends(get_db)
):
    student = db.scalar(
        select(Student).where(Student.email == login_data.email)
    )

    if not student or not verify_password(
        login_data.password,
        student.hashed_password
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password.",
            headers={"WWW-Authenticate": "Bearer"}
        )

    if not student.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This account is inactive."
        )

    access_token = create_access_token(
        data={"sub": str(student.id)}
    )

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }

@router.get("/me", response_model=StudentResponse)
def get_my_profile(
    current_student: Student = Depends(get_current_student)
):
    return current_student