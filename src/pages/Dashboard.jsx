import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Plus, Trash2, Edit2, Check, X } from 'lucide-react';

const Dashboard = () => {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({ title: '', description: '' });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', description: '' });
  const { token } = useContext(AuthContext);

  const authConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  const fetchItems = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/items', authConfig);
      setItems(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [token]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newItem.title) return;
    try {
      const res = await axios.post('http://localhost:5000/api/items', newItem, authConfig);
      setItems([res.data, ...items]);
      setNewItem({ title: '', description: '' });
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/items/${id}`, authConfig);
      setItems(items.filter(item => item._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditInit = (item) => {
    setEditingId(item._id);
    setEditForm({ title: item.title, description: item.description || '' });
  };

  const handleEditCancel = () => {
    setEditingId(null);
  };

  const handleEditSave = async (id) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/items/${id}`, editForm, authConfig);
      setItems(items.map(item => item._id === id ? res.data : item));
      setEditingId(null);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <h2 className="gradient-text" style={{ fontSize: '2rem' }}>Your Items</h2>
      </div>

      <div className="card glass-panel mb-8">
        <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Create New Item</h3>
        <form onSubmit={handleCreate} className="flex flex-col gap-4">
          <div className="flex gap-4">
            <input 
              type="text" 
              placeholder="Item Title" 
              className="form-input" 
              value={newItem.title}
              onChange={(e) => setNewItem({...newItem, title: e.target.value})}
              required
            />
            <input 
              type="text" 
              placeholder="Description (Optional)" 
              className="form-input"
              value={newItem.description}
              onChange={(e) => setNewItem({...newItem, description: e.target.value})}
            />
            <button type="submit" className="btn btn-primary" style={{ whiteSpace: 'nowrap' }}>
              <Plus size={18} /> Add Item
            </button>
          </div>
        </form>
      </div>

      <div className="flex flex-col gap-4">
        {items.length === 0 ? (
          <div className="text-center py-8" style={{ color: 'var(--text-secondary)' }}>
            No items found. Create one above!
          </div>
        ) : (
          items.map(item => (
            <div key={item._id} className="card glass-panel flex justify-between items-center" style={{ padding: '1rem 1.5rem' }}>
              {editingId === item._id ? (
                <div className="flex gap-4 w-full items-center mr-4">
                  <input 
                    type="text" 
                    className="form-input" 
                    value={editForm.title}
                    onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                  />
                  <input 
                    type="text" 
                    className="form-input" 
                    value={editForm.description}
                    onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                  />
                </div>
              ) : (
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: '600' }}>{item.title}</h4>
                  {item.description && <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>{item.description}</p>}
                </div>
              )}
              
              <div className="flex gap-2">
                {editingId === item._id ? (
                  <>
                    <button onClick={() => handleEditSave(item._id)} className="btn btn-secondary" style={{ padding: '0.5rem' }} title="Save">
                      <Check size={18} style={{ color: 'var(--text-primary)' }} />
                    </button>
                    <button onClick={handleEditCancel} className="btn btn-danger" style={{ padding: '0.5rem' }} title="Cancel">
                      <X size={18} />
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEditInit(item)} className="btn btn-secondary" style={{ padding: '0.5rem' }} title="Edit">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => handleDelete(item._id)} className="btn btn-danger" style={{ padding: '0.5rem' }} title="Delete">
                      <Trash2 size={18} />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
