import { useEffect, useState } from 'react';
import api from '../api';
import type { Product } from '../types';

const emptyProduct: Product = { name: '', description: '', price: 0, quantity: 0 };

function AdminPanel() {
  const [products, setProducts] = useState<Product[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Product>(emptyProduct);
  const [isEdit, setIsEdit] = useState(false);

  const loadProducts = () => {
    api.get<Product[]>('/products').then((res) => setProducts(res.data));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const openCreate = () => {
    setEditing({ ...emptyProduct });
    setIsEdit(false);
    setShowModal(true);
  };

  const openEdit = (product: Product) => {
    setEditing({ ...product });
    setIsEdit(true);
    setShowModal(true);
  };

  const handleSave = async () => {
    if (isEdit && editing.id) {
      await api.put(`/products/${editing.id}`, editing);
    } else {
      await api.post('/products', editing);
    }
    setShowModal(false);
    loadProducts();
  };

  const handleDelete = async (id: number) => {
    if (confirm('Delete this product?')) {
      await api.delete(`/products/${id}`);
      loadProducts();
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Admin Panel - Products</h2>
        <button onClick={openCreate} style={btnPrimary}>+ Create</button>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f5f5f5' }}>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Description</th>
            <th style={thStyle}>Price</th>
            <th style={thStyle}>Quantity</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td style={tdStyle}>{p.id}</td>
              <td style={tdStyle}>{p.name}</td>
              <td style={tdStyle}>{p.description}</td>
              <td style={tdStyle}>{p.price}</td>
              <td style={tdStyle}>{p.quantity}</td>
              <td style={tdStyle}>
                <button onClick={() => openEdit(p)} style={btnSmall}>Edit</button>{' '}
                <button onClick={() => handleDelete(p.id!)} style={btnDanger}>Delete</button>
              </td>
            </tr>
          ))}
          {products.length === 0 && (
            <tr>
              <td style={tdStyle} colSpan={6}>No products found</td>
            </tr>
          )}
        </tbody>
      </table>

      {showModal && (
        <div style={overlay}>
          <div style={modal}>
            <h3>{isEdit ? 'Edit Product' : 'Create Product'}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input
                placeholder="Name"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                style={inputStyle}
              />
              <input
                placeholder="Description"
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                style={inputStyle}
              />
              <input
                type="number"
                placeholder="Price"
                value={editing.price}
                onChange={(e) => setEditing({ ...editing, price: parseFloat(e.target.value) || 0 })}
                style={inputStyle}
              />
              <input
                type="number"
                placeholder="Quantity"
                value={editing.quantity}
                onChange={(e) => setEditing({ ...editing, quantity: parseInt(e.target.value) || 0 })}
                style={inputStyle}
              />
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button onClick={() => setShowModal(false)} style={btnSmall}>Cancel</button>
                <button onClick={handleSave} style={btnPrimary}>Save</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const thStyle: React.CSSProperties = {
  padding: '10px',
  textAlign: 'left',
  borderBottom: '2px solid #ddd',
};

const tdStyle: React.CSSProperties = {
  padding: '10px',
  borderBottom: '1px solid #eee',
};

const btnPrimary: React.CSSProperties = {
  padding: '8px 16px',
  backgroundColor: '#1976d2',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
};

const btnSmall: React.CSSProperties = {
  padding: '4px 12px',
  backgroundColor: '#eee',
  border: '1px solid #ccc',
  borderRadius: '4px',
  cursor: 'pointer',
};

const btnDanger: React.CSSProperties = {
  padding: '4px 12px',
  backgroundColor: '#d32f2f',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
};

const overlay: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.5)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};

const modal: React.CSSProperties = {
  backgroundColor: 'white',
  padding: '24px',
  borderRadius: '8px',
  width: '400px',
};

const inputStyle: React.CSSProperties = {
  padding: '8px',
  border: '1px solid #ccc',
  borderRadius: '4px',
  fontSize: '14px',
};

export default AdminPanel;
