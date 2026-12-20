from fastapi import APIRouter, Depends, Response, HTTPException, status
from sqlalchemy.orm import Session
from ..schemas.user import UserRead, UserCreate, UserLogin, UserUpdate, UserLogin, UserRoleUpdate
from ..services.user_services import (
    get_all_users,
    get_user,
    create_user,
    modify_user,
    delete_user,
    authenticate_user,
    update_user_role
)
from ..db import get_db
from ..auth import create_access_token, verify_current_user, is_admin

router = APIRouter(prefix="/users", tags=["users"])

@router.get("/", response_model=list[UserRead])
def read_users(db: Session = Depends(get_db), admin_user: int = Depends(is_admin)):
    return get_all_users(db)

@router.get("/{user_id}", response_model=UserRead)
def read_user(user_id: int, db: Session = Depends(get_db)):
    user_db = get_user(db, id=user_id)
    if not user_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    return user_db

@router.post("/", response_model=UserRead)
def add_user(user: UserCreate, db: Session = Depends(get_db)):
    # L'inscription publique crée toujours un compte utilisateur simple
    return create_user(
        db,
        name=user.name,
        email=user.email,
        password=user.password,
        role="user"
    )

@router.post("/admin", response_model=UserRead)
def add_user_by_admin(
    user: UserCreate,
    db: Session = Depends(get_db),
    admin_user: int = Depends(is_admin)
):
    # Route réservée à un administrateur connecté pour créer un admin ou un user
    return create_user(
        db,
        name=user.name,
        email=user.email,
        password=user.password,
        role=user.role
    )

@router.put("/{user_id}", response_model=UserRead)
def modify_users(
    user_id: int,
    user: UserUpdate,
    db: Session = Depends(get_db),
    current_user_id: int = Depends(verify_current_user)
):
    current_user = get_user(db, id=current_user_id)
    target_user = get_user(db, id=user_id)

    if not target_user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

    if current_user.role != "admin" and current_user_id != user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Accès refusé")

    new_role = user.role if (current_user.role == "admin" and user.role) else target_user.role

    return modify_user(
        db,
        id=user_id,
        name=user.name,
        email=user.email,
        password=user.password,
        role=new_role
    )

@router.delete("/{user_id}", response_model=UserRead)
def delete_users(
    user_id: int,
    db: Session = Depends(get_db),
    admin_user: int = Depends(is_admin)
):
    user_db = delete_user(db, id=user_id)
    if not user_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    return user_db

@router.post("/login")
def login(response: Response, user: UserLogin, db: Session = Depends(get_db)):
    user_db = authenticate_user(db, user.email, user.password)
    if not user_db:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Identifiants non valides"
        )
    token = create_access_token({"sub": str(user_db.id)})
    response.set_cookie(key="access_token", value=f"Bearer {token}", httponly=True)
    return {
        "message": "Logged in",
        "user": {
            "id": user_db.id,
            "name": user_db.name,
            "email": user_db.email,
            "role": user_db.role
        }
    }

@router.post("/logout")
def logout(response: Response):
    response.delete_cookie("access_token")
    return {"message": "Déconnecté avec succès"}

@router.put("/{user_id}/role")
def change_user_role(
    user_id: int,
    role_data: UserRoleUpdate,
    db: Session = Depends(get_db),
    admin_id: int = Depends(is_admin),
):
    updated = update_user_role(db, user_id, role_data.role)
    if not updated:
        raise HTTPException(status_code=400, detail="Utilisateur introuvable ou rôle invalide")
    return updated