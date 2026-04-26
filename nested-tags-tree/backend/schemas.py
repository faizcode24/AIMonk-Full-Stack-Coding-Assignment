from pydantic import BaseModel
from typing import Optional, List, Union, Dict, Any
from datetime import datetime

class TagSchema(BaseModel):
    name: str
    children: Optional[List[Dict[str, Any]]] = None
    data: Optional[str] = None

    class Config:
        from_attributes = True


class TagTreeCreate(BaseModel):
    name: str
    children: Optional[List[Dict[str, Any]]] = None
    data: Optional[str] = None


class TagTreeUpdate(BaseModel):
    name: Optional[str] = None
    tree_data: Optional[Dict[str, Any]] = None


class TagTreeResponse(BaseModel):
    id: int
    name: str
    tree_data: Dict[str, Any]
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class ErrorResponse(BaseModel):
    detail: str
