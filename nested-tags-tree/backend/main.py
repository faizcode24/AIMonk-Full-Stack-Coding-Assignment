from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
from database import engine, get_db, Base
from models import TagTree
from schemas import TagTreeResponse, TagTreeCreate
import json

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Nested Tags Tree API",
    description="API for managing nested tag trees",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "ok"}


@app.get("/api/trees", response_model=List[dict])
async def get_all_trees(db: Session = Depends(get_db)):
    """
    Get all saved tree hierarchies from database.
    Returns a list of all trees with their IDs and data.
    """
    try:
        trees = db.query(TagTree).all()
        result = []
        for tree in trees:
            tree_dict = tree.tree_data.copy() if isinstance(tree.tree_data, dict) else json.loads(tree.tree_data)
            tree_dict['id'] = tree.id
            result.append(tree_dict)
        return result
    except Exception as e:
        print(f"Error fetching trees: {e}")
        return []


@app.post("/api/trees", response_model=dict)
async def create_tree(tree_data: dict, db: Session = Depends(get_db)):
    """
    Create a new tree hierarchy.
    Accepts the complete tree structure and saves it to the database.
    """
    try:
        # Extract only name, children, and data properties
        cleaned_data = clean_tree_data(tree_data)
        
        tag_tree = TagTree(
            name=cleaned_data.get('name', 'root'),
            tree_data=cleaned_data
        )
        db.add(tag_tree)
        db.commit()
        db.refresh(tag_tree)
        
        response = cleaned_data.copy()
        response['id'] = tag_tree.id
        return response
    except Exception as e:
        db.rollback()
        print(f"Error creating tree: {e}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Error creating tree: {str(e)}"
        )


@app.put("/api/trees/{tree_id}", response_model=dict)
async def update_tree(tree_id: int, tree_data: dict, db: Session = Depends(get_db)):
    """
    Update an existing tree hierarchy.
    """
    try:
        tag_tree = db.query(TagTree).filter(TagTree.id == tree_id).first()
        
        if not tag_tree:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Tree with id {tree_id} not found"
            )
        
        # Extract only name, children, and data properties
        cleaned_data = clean_tree_data(tree_data)
        
        tag_tree.name = cleaned_data.get('name', 'root')
        tag_tree.tree_data = cleaned_data
        
        db.commit()
        db.refresh(tag_tree)
        
        response = cleaned_data.copy()
        response['id'] = tag_tree.id
        return response
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        print(f"Error updating tree: {e}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Error updating tree: {str(e)}"
        )


@app.get("/api/trees/{tree_id}", response_model=dict)
async def get_tree(tree_id: int, db: Session = Depends(get_db)):
    """
    Get a specific tree hierarchy by ID.
    """
    try:
        tag_tree = db.query(TagTree).filter(TagTree.id == tree_id).first()
        
        if not tag_tree:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Tree with id {tree_id} not found"
            )
        
        response = tag_tree.tree_data.copy() if isinstance(tag_tree.tree_data, dict) else json.loads(tag_tree.tree_data)
        response['id'] = tag_tree.id
        return response
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error fetching tree: {e}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Error fetching tree: {str(e)}"
        )


@app.delete("/api/trees/{tree_id}")
async def delete_tree(tree_id: int, db: Session = Depends(get_db)):
    """
    Delete a tree hierarchy by ID.
    """
    try:
        tag_tree = db.query(TagTree).filter(TagTree.id == tree_id).first()
        
        if not tag_tree:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Tree with id {tree_id} not found"
            )
        
        db.delete(tag_tree)
        db.commit()
        
        return {"message": "Tree deleted successfully", "id": tree_id}
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        print(f"Error deleting tree: {e}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Error deleting tree: {str(e)}"
        )


def clean_tree_data(tree_dict):
    """
    Recursively clean tree data to include only 'name', 'children', and 'data' properties.
    Removes any other properties added by the frontend.
    """
    if not isinstance(tree_dict, dict):
        return tree_dict
    
    cleaned = {}
    
    if 'name' in tree_dict:
        cleaned['name'] = tree_dict['name']
    
    if 'children' in tree_dict and tree_dict['children']:
        cleaned['children'] = [clean_tree_data(child) for child in tree_dict['children']]
    
    if 'data' in tree_dict and tree_dict['data']:
        cleaned['data'] = tree_dict['data']
    
    return cleaned


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
