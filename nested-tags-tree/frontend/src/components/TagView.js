import React, { useState } from 'react';
import './TagView.css';

function TagView({ tag, onUpdate, depth = 0 }) {
  const [collapsed, setCollapsed] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(tag.name);
  const [dataInput, setDataInput] = useState(tag.data || '');

  const hasChildren = tag.children && tag.children.length > 0;
  const hasData = tag.data !== undefined && !hasChildren;

  const handleCollapseToggle = () => {
    setCollapsed(!collapsed);
  };

  const handleNameClick = () => {
    setEditingName(true);
    setNameInput(tag.name);
  };

  const handleNameChange = (e) => {
    setNameInput(e.target.value);
  };

  const handleNameKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveName();
    } else if (e.key === 'Escape') {
      setEditingName(false);
    }
  };

  const handleSaveName = () => {
    const updatedTag = { ...tag, name: nameInput };
    onUpdate(updatedTag);
    setEditingName(false);
  };

  const handleDataChange = (e) => {
    const newData = e.target.value;
    setDataInput(newData);
    const updatedTag = { ...tag, data: newData };
    onUpdate(updatedTag);
  };

  const handleAddChild = () => {
    let updatedTag;
    
    if (hasData) {
      // Replace data with children
      updatedTag = {
        ...tag,
        data: undefined,
        children: [
          {
            name: 'New Child',
            data: 'Data'
          }
        ]
      };
    } else {
      // Add to existing children
      updatedTag = {
        ...tag,
        children: [
          ...(tag.children || []),
          {
            name: 'New Child',
            data: 'Data'
          }
        ]
      };
    }
    
    setCollapsed(false); // Expand when adding child
    onUpdate(updatedTag);
  };

  const handleChildUpdate = (index, updatedChild) => {
    const updatedTag = {
      ...tag,
      children: tag.children.map((child, i) => i === index ? updatedChild : child)
    };
    onUpdate(updatedTag);
  };

  const handleDeleteChild = (index) => {
    if (window.confirm('Delete this child?')) {
      const updatedTag = {
        ...tag,
        children: tag.children.filter((_, i) => i !== index)
      };
      onUpdate(updatedTag);
    }
  };

  return (
    <div className={`tag-view tag-depth-${depth}`}>
      <div className="tag-header">
        <button 
          className="collapse-btn"
          onClick={handleCollapseToggle}
          title={collapsed ? 'Expand' : 'Collapse'}
        >
          {collapsed ? '>' : 'v'}
        </button>

        {editingName ? (
          <input
            type="text"
            className="tag-name-input"
            value={nameInput}
            onChange={handleNameChange}
            onKeyDown={handleNameKeyDown}
            onBlur={handleSaveName}
            autoFocus
          />
        ) : (
          <h3 
            className="tag-name"
            onClick={handleNameClick}
            title="Click to edit name"
          >
            {tag.name}
          </h3>
        )}

        <button 
          className="add-child-btn"
          onClick={handleAddChild}
          title="Add child tag"
        >
          + Add Child
        </button>
      </div>

      {!collapsed && (
        <div className="tag-content">
          {hasData && (
            <div className="tag-data-field">
              <label>Data:</label>
              <input
                type="text"
                className="tag-data-input"
                value={dataInput}
                onChange={handleDataChange}
                placeholder="Enter tag data"
              />
            </div>
          )}

          {hasChildren && (
            <div className="tag-children">
              {tag.children.map((child, index) => (
                <div key={index} className="child-wrapper">
                  <TagView 
                    tag={child} 
                    onUpdate={(updatedChild) => handleChildUpdate(index, updatedChild)}
                    depth={depth + 1}
                  />
                  <button
                    className="delete-child-btn"
                    onClick={() => handleDeleteChild(index)}
                    title="Delete this child"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default TagView;
