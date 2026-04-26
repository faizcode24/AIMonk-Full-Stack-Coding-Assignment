import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TagView from './components/TagView';
import './App.css';

const API_BASE_URL = 'http://localhost:8000/api';

function App() {
  const [trees, setTrees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTrees();
  }, []);

  const fetchTrees = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/trees`);
      setTrees(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching trees:', err);
      setError('Failed to load trees from server');
      // Initialize with default tree if no trees in DB
      setTrees([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTree = () => {
    const newTree = {
      name: 'root',
      children: []
    };
    setTrees([...trees, newTree]);
  };

  const handleUpdateTree = (index, updatedTree) => {
    const newTrees = [...trees];
    newTrees[index] = updatedTree;
    setTrees(newTrees);
  };

  const handleExportTree = async (index) => {
    const tree = trees[index];
    const treeData = JSON.stringify(tree, ['name', 'children', 'data'], 2);
    
    console.log('Exported Tree:', treeData);
    alert('Tree exported! Check console for JSON output.');

    try {
      if (tree.id) {
        // Update existing tree
        await axios.put(`${API_BASE_URL}/trees/${tree.id}`, tree);
        alert('Tree updated in database successfully!');
      } else {
        // Save new tree
        const response = await axios.post(`${API_BASE_URL}/trees`, tree);
        const newTrees = [...trees];
        newTrees[index].id = response.data.id;
        setTrees(newTrees);
        alert('Tree saved to database successfully!');
      }
    } catch (err) {
      console.error('Error saving/updating tree:', err);
      alert('Failed to save tree to database');
    }
  };

  const handleDeleteTree = (index) => {
    if (window.confirm('Are you sure you want to delete this tree?')) {
      const tree = trees[index];
      if (tree.id) {
        axios.delete(`${API_BASE_URL}/trees/${tree.id}`)
          .then(() => {
            const newTrees = trees.filter((_, i) => i !== index);
            setTrees(newTrees);
          })
          .catch(err => console.error('Error deleting tree:', err));
      } else {
        const newTrees = trees.filter((_, i) => i !== index);
        setTrees(newTrees);
      }
    }
  };

  if (loading) {
    return <div className="app-container"><p>Loading trees...</p></div>;
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Nested Tags Tree Manager</h1>
        <button className="btn btn-primary" onClick={handleAddTree}>
          + New Tree
        </button>
      </header>

      {error && <div className="error-message">{error}</div>}

      <div className="trees-container">
        {trees.length === 0 ? (
          <div className="empty-state">
            <p>No trees yet. Create a new one to get started!</p>
          </div>
        ) : (
          trees.map((tree, index) => (
            <div key={index} className="tree-wrapper">
              <div className="tree-controls">
                <h2>Tree {index + 1}</h2>
                <div className="tree-buttons">
                  <button 
                    className="btn btn-success" 
                    onClick={() => handleExportTree(index)}
                  >
                    Export & Save
                  </button>
                  <button 
                    className="btn btn-danger" 
                    onClick={() => handleDeleteTree(index)}
                  >
                    Delete
                  </button>
                </div>
              </div>
              <TagView 
                tag={tree} 
                onUpdate={(updatedTag) => handleUpdateTree(index, updatedTag)}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
