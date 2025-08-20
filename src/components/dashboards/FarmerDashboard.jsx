import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Notification from '../common/Notification';

const FarmerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [notifications, setNotifications] = useState([]);
  const [products, setProducts] = useState([]);
  const [productForm, setProductForm] = useState({
    name: '',
    category: '',
    price: '',
    qty: '',
    qtyUnit: '',
    description: '',
    image: ''
  });

  useEffect(() => {
    // Load farmer notifications
    const farmerNotifications = JSON.parse(localStorage.getItem('farmerNotifications') || '[]');
    const userNotifications = farmerNotifications.filter(notification => notification.farmerId === user?.id);
    setNotifications(userNotifications);
  }, [user?.id]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('farmerProducts') || '[]');
    setProducts(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem('farmerProducts', JSON.stringify(products));
  }, [products]);

  const handleProductInputChange = (e) => {
    const { name, value } = e.target;
    setProductForm(prev => ({ ...prev, [name]: value }));
  };

  const clearProductForm = () => {
    setProductForm({ name: '', category: '', price: '', qty: '', qtyUnit: '', description: '', image: '' });
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!productForm.name || !productForm.category || !productForm.price || !productForm.qty || !productForm.qtyUnit) {
      alert('Please fill all required fields.');
      return;
    }
    const newProduct = {
      id: Date.now(),
      ...productForm
    };
    setProducts([newProduct, ...products]);
    clearProductForm();
  };

  const handleProductImageChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setProductForm(prev => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleMarkNotificationAsRead = (notificationId) => {
    const updatedNotifications = notifications.map(notification => 
      notification.id === notificationId ? { ...notification, read: true } : notification
    );
    setNotifications(updatedNotifications);
    
    // Update in localStorage
    const allFarmerNotifications = JSON.parse(localStorage.getItem('farmerNotifications') || '[]');
    const updatedAllNotifications = allFarmerNotifications.map(notification => 
      notification.id === notificationId ? { ...notification, read: true } : notification
    );
    localStorage.setItem('farmerNotifications', JSON.stringify(updatedAllNotifications));
  };

  const handleDeleteNotification = (notificationId) => {
    const updatedNotifications = notifications.filter(notification => notification.id !== notificationId);
    setNotifications(updatedNotifications);
    
    // Update in localStorage
    const allFarmerNotifications = JSON.parse(localStorage.getItem('farmerNotifications') || '[]');
    const updatedAllNotifications = allFarmerNotifications.filter(notification => notification.id !== notificationId);
    localStorage.setItem('farmerNotifications', JSON.stringify(updatedAllNotifications));
  };

  // Mock Data
  const mockOrders = [
    { id: 1, product: 'Wheat', quantity: '100kg', buyer: 'ABC Traders', status: 'Completed', date: '2024-01-15', amount: '₹2,500' },
    { id: 2, product: 'Rice', quantity: '150kg', buyer: 'XYZ Foods', status: 'Pending', date: '2024-01-18', amount: '₹5,250' },
    { id: 3, product: 'Corn', quantity: '50kg', buyer: 'DEF Corp', status: 'Completed', date: '2024-01-10', amount: '₹1,000' },
  ];
  const mockReceipts = [
    { id: 1, orderId: 1, date: '2024-01-15', amount: '₹2,500', file: '#' },
    { id: 2, orderId: 3, date: '2024-01-10', amount: '₹1,000', file: '#' },
  ];
  const mockTransactions = [
    { id: 1, date: '2024-01-15', description: 'Order #1 Payment', amount: '+₹2,500', type: 'Credit', balance: '₹10,000' },
    { id: 2, date: '2024-01-10', description: 'Order #3 Payment', amount: '+₹1,000', type: 'Credit', balance: '₹7,500' },
    { id: 3, date: '2024-01-05', description: 'Platform Fee', amount: '-₹100', type: 'Debit', balance: '₹6,500' },
  ];
  const mockNotifications = [
    { id: 1, message: 'Order #2 is pending confirmation.', date: '2024-01-18' },
    { id: 2, message: 'Payment received for Order #1.', date: '2024-01-15' },
    { id: 3, message: 'Order #3 completed successfully.', date: '2024-01-10' },
  ];

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/');
    }
  };

  return (
    <div className="container-fluid">
      {/* Header */}
      <div className="row bg-success text-white p-3 mb-4">
        <div className="col-md-6">
          <h2>Farmer Dashboard</h2>
          <p className="mb-0">Welcome back, {user?.firstName} {user?.lastName}</p>
        </div>
        <div className="col-md-6 text-end d-flex align-items-center justify-content-end gap-3">
          <Notification 
            notifications={notifications}
            onMarkAsRead={handleMarkNotificationAsRead}
            onDelete={handleDeleteNotification}
          />
          <button onClick={handleLogout} className="btn btn-outline-light">Logout</button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="row mb-4">
        <div className="col-12">
          <ul className="nav nav-tabs">
            <li className="nav-item">
              <button className={`nav-link ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>Overview</button>
            </li>
            <li className="nav-item">
              <button className={`nav-link ${activeTab === 'products' ? 'active' : ''}`} onClick={() => setActiveTab('products')}>Products</button>
            </li>
            <li className="nav-item">
              <button className={`nav-link ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>My Orders</button>
            </li>
            <li className="nav-item">
              <button className={`nav-link ${activeTab === 'receipts' ? 'active' : ''}`} onClick={() => setActiveTab('receipts')}>Receipts</button>
            </li>
            <li className="nav-item">
              <button className={`nav-link ${activeTab === 'transactions' ? 'active' : ''}`} onClick={() => setActiveTab('transactions')}>Transactions</button>
            </li>
            <li className="nav-item">
              <button className={`nav-link ${activeTab === 'notifications' ? 'active' : ''}`} onClick={() => setActiveTab('notifications')}>Notifications</button>
            </li>
            <li className="nav-item">
              <button className={`nav-link ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>Profile</button>
            </li>
            <li className="nav-item">
              <button className={`nav-link ${activeTab === 'support' ? 'active' : ''}`} onClick={() => setActiveTab('support')}>Support</button>
            </li>
          </ul>
        </div>
      </div>

      {/* Tab Content */}
      <div className="row">
        <div className="col-12">
          {activeTab === 'overview' && (
            <div className="row">
              <div className="col-md-4 mb-4">
                <div className="card bg-primary text-white">
                  <div className="card-body">
                    <h5 className="card-title">Total Orders</h5>
                    <h3>{mockOrders.length}</h3>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-4">
                <div className="card bg-success text-white">
                  <div className="card-body">
                    <h5 className="card-title">Total Sales</h5>
                    <h3>₹8,750</h3>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-4">
                <div className="card bg-warning text-white">
                  <div className="card-body">
                    <h5 className="card-title">Pending Orders</h5>
                    <h3>{mockOrders.filter(o => o.status === 'Pending').length}</h3>
                  </div>
                </div>
              </div>

              {/* Recent Products */}
              <div className="col-12">
                <div className="card">
                  <div className="card-header d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">Recent Products</h5>
                    <button className="btn btn-sm btn-outline-primary" onClick={() => setActiveTab('products')}>Add Product</button>
                  </div>
                  <div className="card-body">
                    {products.length === 0 ? (
                      <div className="text-muted">No products yet. Click "Add Product" to create your first one.</div>
                    ) : (
                      <div className="row">
                        {products.slice(0, 8).map(p => (
                          <div key={p.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                            <div className="card h-100 shadow-sm">
                              {p.image && (
                                <div className="position-relative" style={{height: '140px', overflow: 'hidden'}}>
                                  <img src={p.image} alt={p.name} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                                </div>
                              )}
                              <div className="card-body">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                  <span className="badge bg-light text-muted text-uppercase">{p.category || 'General'}</span>
                                  <span className="fw-bold text-success">₹{p.price}</span>
                                </div>
                                <h6 className="fw-bold mb-1">{p.name}</h6>
                                <p className="text-muted mb-3" style={{fontSize: '0.9rem', minHeight: '42px'}}>
                                  {p.description || 'No description'}
                                </p>
                                <div className="d-flex justify-content-between align-items-center">
                                  <small className="text-muted">Qty: {p.qty} {p.qtyUnit}</small>
                                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDeleteProduct(p.id)}>Delete</button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">My Orders / Sales History</h5>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Product</th>
                        <th>Quantity</th>
                        <th>Buyer</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockOrders.map(order => (
                        <tr key={order.id}>
                          <td>#{order.id}</td>
                          <td>{order.product}</td>
                          <td>{order.quantity}</td>
                          <td>{order.buyer}</td>
                          <td>
                            <span className={`badge ${order.status === 'Completed' ? 'bg-success' : 'bg-warning'}`}>{order.status}</span>
                          </td>
                          <td>{order.date}</td>
                          <td>{order.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'receipts' && (
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Receipts</h5>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Receipt ID</th>
                        <th>Order ID</th>
                        <th>Date</th>
                        <th>Amount</th>
                        <th>Download</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockReceipts.map(receipt => (
                        <tr key={receipt.id}>
                          <td>#{receipt.id}</td>
                          <td>#{receipt.orderId}</td>
                          <td>{receipt.date}</td>
                          <td>{receipt.amount}</td>
                          <td><a href={receipt.file} className="btn btn-sm btn-primary">Download</a></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'transactions' && (
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Transaction History</h5>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Description</th>
                        <th>Amount</th>
                        <th>Type</th>
                        <th>Balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockTransactions.map(tx => (
                        <tr key={tx.id}>
                          <td>{tx.date}</td>
                          <td>{tx.description}</td>
                          <td>{tx.amount}</td>
                          <td>{tx.type}</td>
                          <td>{tx.balance}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Notifications</h5>
              </div>
              <div className="card-body">
                <ul className="list-group">
                  {mockNotifications.map(note => (
                    <li key={note.id} className="list-group-item d-flex justify-content-between align-items-center">
                      {note.message}
                      <span className="badge bg-secondary">{note.date}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Profile & Settings</h5>
              </div>
              <div className="card-body">
                <p><strong>Name:</strong> {user?.firstName} {user?.lastName}</p>
                <p><strong>Email/ID:</strong> {user?.email}</p>
                <p><strong>Bank Details:</strong> (Not set)</p>
                <button className="btn btn-primary btn-sm me-2">Edit Profile</button>
                <button className="btn btn-secondary btn-sm">Change Password</button>
              </div>
            </div>
          )}

          {activeTab === 'support' && (
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Support</h5>
              </div>
              <div className="card-body">
                <p>Need help? Contact our support team 24/7.</p>
                <button className="btn btn-info">Contact Support</button>
                <a href="#" className="btn btn-link">FAQ</a>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="row">
              <div className="col-lg-5 mb-4">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-header bg-white">
                    <h5 className="mb-0 fw-bold">Product Management</h5>
                  </div>
                  <div className="card-body">
                    <form onSubmit={handleAddProduct}>
                      <div className="mb-3">
                        <label className="form-label">Name</label>
                        <input type="text" className="form-control" name="name" value={productForm.name} onChange={handleProductInputChange} placeholder="Enter product name" />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Category</label>
                        <input type="text" className="form-control" name="category" value={productForm.category} onChange={handleProductInputChange} placeholder="e.g., Grains, Pulses" />
                      </div>
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Price (₹)</label>
                          <input type="number" className="form-control" name="price" value={productForm.price} onChange={handleProductInputChange} placeholder="0" min="0" step="0.01" />
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Qty</label>
                          <input type="number" className="form-control" name="qty" value={productForm.qty} onChange={handleProductInputChange} placeholder="0" min="0" />
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Qty Unit</label>
                        <input type="text" className="form-control" name="qtyUnit" value={productForm.qtyUnit} onChange={handleProductInputChange} placeholder="e.g., kg, quintal, ton" />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Description</label>
                        <textarea className="form-control" rows="3" name="description" value={productForm.description} onChange={handleProductInputChange} placeholder="Short description" />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Product Image</label>
                        <input type="file" className="form-control" accept="image/*" onChange={handleProductImageChange} />
                        {productForm.image && (
                          <div className="mt-2">
                            <img src={productForm.image} alt="Preview" style={{height: '80px', width: '80px', objectFit: 'cover', borderRadius: '6px'}} />
                          </div>
                        )}
                      </div>
                      <div className="d-grid">
                        <button type="submit" className="btn btn-primary">Add Product</button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
              <div className="col-lg-7 mb-4">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-header bg-white d-flex justify-content-between align-items-center">
                    <h5 className="mb-0 fw-bold">Product Information</h5>
                    <span className="text-muted">Total: {products.length}</span>
                  </div>
                  <div className="card-body">
                    {products.length === 0 ? (
                      <div className="text-center text-muted py-5">No products added yet.</div>
                    ) : (
                      <div className="table-responsive">
                        <table className="table table-hover">
                          <thead className="table-light">
                            <tr>
                              <th>Name</th>
                              <th>Category</th>
                              <th>Price (₹)</th>
                              <th>Qty</th>
                              <th>Unit</th>
                              <th>Description</th>
                              <th>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {products.map(p => (
                              <tr key={p.id}>
                                <td className="fw-semibold">{p.name}</td>
                                <td>{p.category}</td>
                                <td>{p.price}</td>
                                <td>{p.qty}</td>
                                <td>{p.qtyUnit}</td>
                                <td style={{maxWidth: '240px'}} className="text-truncate">{p.description}</td>
                                <td>
                                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDeleteProduct(p.id)}>Delete</button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;
