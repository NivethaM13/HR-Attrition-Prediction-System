from datetime import datetime, timedelta, timezone
from jose import jwt, JWTError
from passlib.context import CryptContext
from fastapi.security import OAuth2PasswordBearer

from app.core.config import settings

# =====================================================
# OAuth2
# =====================================================

oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="/auth/login"
)

# =====================================================
# Password Hashing
# =====================================================

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

# =====================================================
# Token Blacklist
# =====================================================

TOKEN_BLACKLIST = set()

# =====================================================
# Password Functions
# =====================================================

def hash_password(password: str):
    return pwd_context.hash(password)


def verify_password(
    plain_password: str,
    hashed_password: str
):
    return pwd_context.verify(
        plain_password,
        hashed_password
    )

# =====================================================
# JWT Token
# =====================================================

def create_access_token(
    data: dict,
    expires_delta: timedelta = None
):

    to_encode = data.copy()

    if expires_delta:
        expire = datetime.now(
            timezone.utc
        ) + expires_delta

    else:
        expire = datetime.now(
            timezone.utc
        ) + timedelta(
            minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
        )

    to_encode.update({
        "exp": expire
    })

    return jwt.encode(
        to_encode,
        settings.SECRET_KEY,
        algorithm=settings.ALGORITHM
    )

# =====================================================
# Verify Token
# =====================================================

def verify_token(token: str):

    if token in TOKEN_BLACKLIST:
        return None

    try:

        payload = jwt.decode(
            token,
            settings.SECRET_KEY,
            algorithms=[settings.ALGORITHM]
        )

        return payload

    except JWTError:
        return None

# =====================================================
# Current User Email
# =====================================================

def get_current_user_email(
    token: str
):

    payload = verify_token(token)

    if payload is None:
        return None

    return payload.get("sub")

# =====================================================
# Blacklist Token
# =====================================================

def blacklist_token(
    token: str
):

    TOKEN_BLACKLIST.add(token)

# =====================================================
# Check Token
# =====================================================

def is_token_blacklisted(
    token: str
):

    return token in TOKEN_BLACKLIST