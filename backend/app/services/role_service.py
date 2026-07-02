from sqlalchemy.orm import Session

from app.models.role_model import Role
from app.schemas.role_schema import RoleCreate


# ==========================================
# Get All Roles
# ==========================================
def get_all_roles(db: Session):
    return db.query(Role).order_by(Role.id).all()


# ==========================================
# Get Role By ID
# ==========================================
def get_role_by_id(db: Session, role_id: int):
    return db.query(Role).filter(Role.id == role_id).first()


# ==========================================
# Create Role
# ==========================================
def create_role(db: Session, role: RoleCreate):

    existing_role = (
        db.query(Role)
        .filter(Role.role_name == role.role_name)
        .first()
    )

    if existing_role:
        return None

    new_role = Role(
        role_name=role.role_name,
        description=role.description
    )

    db.add(new_role)
    db.commit()
    db.refresh(new_role)

    return new_role


# ==========================================
# Update Role
# ==========================================
def update_role(
    db: Session,
    role_id: int,
    role: RoleCreate
):

    db_role = get_role_by_id(db, role_id)

    if not db_role:
        return None

    db_role.role_name = role.role_name
    db_role.description = role.description

    db.commit()
    db.refresh(db_role)

    return db_role


# ==========================================
# Delete Role
# ==========================================
def delete_role(
    db: Session,
    role_id: int
):

    db_role = get_role_by_id(db, role_id)

    if not db_role:
        return False

    db.delete(db_role)
    db.commit()

    return True