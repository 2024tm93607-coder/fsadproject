// src/components/Equipment.jsx
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchEquipment } from '../redux/actions/equipmentActions';
import { Button, Card, Col, Container, Row, Spinner, Alert, Form, InputGroup } from 'react-bootstrap';
import { PencilSquare, Trash, Image } from 'react-bootstrap-icons';

const Equipment = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, token } = useSelector((state) => state.auth);
  const { items, loading, error } = useSelector((state) => state.equipment);

  // --- State for Filters ---
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [availabilityFilter, setAvailabilityFilter] = useState('All Statuses');
  
  const isAdmin = user && user.role === 'admin';

  // --- Fetch on mount ---
  useEffect(() => {
    if (!token) {
      navigate('/login');
    } else {
      // We'll fetch all and filter on the front-end for this example
      // (The backend only supports category/availability, not search)
      dispatch(fetchEquipment());
    }
  }, [dispatch, token, navigate]);

  // --- Client-side Filtering ---
  const getFilteredItems = () => {
    return items
      .filter((item) => {
        // Search by name (client-side)
        return item.name.toLowerCase().includes(searchTerm.toLowerCase());
      })
      .filter((item) => {
        // Filter by Category
        if (categoryFilter === 'All Categories') return true;
        return item.category === categoryFilter;
      })
      .filter((item) => {
        // Filter by Availability
        if (availabilityFilter === 'All Statuses') return true;
        if (availabilityFilter === 'Available') return item.available > 0;
        if (availabilityFilter === 'Unavailable') return item.available === 0;
        return true;
      });
  };

  const filteredItems = getFilteredItems();
  
  // Get all unique categories for the dropdown
  const categories = ['All Categories', ...new Set(items.map(item => item.category))];

  // --- Dynamic Badge for Status ---
  const getStatusBadge = (item) => {
    if (item.condition === 'needs_repair' || item.condition === 'damaged') {
      return <span className="badge bg-warning text-dark card-status-badge">Maintenance</span>;
    }
    if (item.available > 0) {
      return <span className="badge bg-success card-status-badge">Available</span>;
    }
    return <span className="badge bg-secondary card-status-badge">Unavailable</span>;
  };

  return (
    // Container is no longer needed, padding is on .equipment-dashboard
    <>
      <Row className="mb-4 align-items-center">
        <Col>
          <h1 className="h2 mb-0">Equipment Dashboard</h1>
        </Col>
        {/* The "+ Add New Equipment" button is now in AppNavbar */}
      </Row>

      {/* --- Filter Bar --- */}
      <div className="filter-bar">
        <Row className="g-3">
          <Col md={4}>
            <Form.Label>Search by Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Search for equipment..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Col>
          <Col md={4}>
            <Form.Label>Category</Form.Label>
            <Form.Select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </Form.Select>
          </Col>
          <Col md={4}>
            <Form.Label>Availability</Form.Label>
            <Form.Select
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
            >
              <option>All Statuses</option>
              <option>Available</option>
              <option>Unavailable</option>
            </Form.Select>
          </Col>
        </Row>
      </div>

      {/* --- Loading and Error States --- */}
      {loading && (
        <div className="text-center py-5">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      )}

      {error && (
        <Alert variant="danger">
          <strong>Error:</strong> {error.message || 'Failed to fetch equipment.'}
        </Alert>
      )}

      {/* --- Empty State --- */}
      {!loading && !error && items.length === 0 && (
        <Alert variant="info">
          No equipment has been added yet.
          {isAdmin && ' Click "Add New Equipment" to get started.'}
        </Alert>
      )}
      
      {/* --- Empty Filtered State --- */}
      {!loading && !error && items.length > 0 && filteredItems.length === 0 && (
        <Alert variant="secondary">
          No equipment matches your current filters.
        </Alert>
      )}

      {/* --- Equipment List --- */}
      <Row>
        {filteredItems.map((item) => (
          <Col md={6} lg={4} key={item._id} className="mb-4">
            <Card className="equipment-card h-100">
              <div className="card-img-placeholder">
                <Image size={50} /> {/* Placeholder icon */}
              </div>
              
              {isAdmin && (
                <div className="card-action-buttons">
                  <Button variant="light" size="sm" className="me-2">
                    <PencilSquare />
                  </Button>
                  <Button variant="light" size="sm">
                    <Trash />
                  </Button>
                </div>
              )}

              <Card.Body>
                {getStatusBadge(item)}
                <Card.Title className="mt-2">{item.name}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">
                  {item.category}
                </Card.Subtitle>
                <Card.Text className="mb-1">
                  <strong>Condition:</strong> {item.condition}
                </Card.Text>
                <Card.Text>
                  <strong>Quantity:</strong> {item.available} / {item.quantity}
                </Card.Text>

                {!isAdmin && (
                  <Button variant="primary" className="w-100 mt-2">
                    Request to Borrow
                  </Button>
                )}
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
};

export default Equipment;