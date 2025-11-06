import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { addEquipment } from '../redux/actions/equipmentActions';
import { toast } from 'react-toastify';

const AddEquipmentForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // --- 1. GET ASYNC STATE ---
  // We need loading and error from the equipment state
  const { user } = useSelector((state) => state.auth);
  const { error, loading } = useSelector((state) => state.equipment);

  // This local state tracks if we *are* submitting
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    condition: 'good',
    quantity: 1,
  });

  // Role check
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      toast.error('You are not authorized to access this page.');
      navigate('/equipment');
    }
  }, [user, navigate]);

  // --- 2. ADD THIS EFFECT ---
  // This effect hook listens for the API call to finish
  useEffect(() => {
    // We only care if we were submitting and are now *not* loading
    if (isSubmitting && !loading) {
      if (!error) {
        // SUCCESS: The API call finished with no error
        toast.success('Equipment added successfully!');
        navigate('/equipment');
      }
      // If there was an error, the <Alert> component will show it
      // In either case, reset the submission tracker
      setIsSubmitting(false);
    }
  }, [loading, isSubmitting, error, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // --- 3. MODIFY HANDLESUBMIT ---
  const handleSubmit = (e) => {
    e.preventDefault();
    // Set our local "isSubmitting" flag to true
    setIsSubmitting(true);
    // Just dispatch the action. The useEffect will handle the rest.
    dispatch(addEquipment(formData));
    
    // We REMOVE the toast and navigate calls from here
  };

  if (user?.role !== 'admin') {
    return null;
  }

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: 'calc(100vh - 56px)' }}>
      <Card style={{ width: '40rem' }} className="shadow-sm">
        <Card.Body className="p-4">
          <h2 className="text-center mb-4">Add New Equipment</h2>
          
          {/* This alert will now show API errors on failure */}
          {error && isSubmitting && (
            <Alert variant="danger">
              Failed to add equipment: {error.message || 'Unknown error'}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            {/* ... (all your Form.Group fields remain the same) ... */}
            <Form.Group className="mb-3">
              <Form.Label>Equipment Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., DSLR Camera"
                required
                disabled={loading} // Disable form while loading
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Control
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g., Electronics"
                required
                disabled={loading} // Disable form while loading
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Condition</Form.Label>
              <Form.Select
                name="condition"
                value={formData.condition}
                onChange={handleChange}
                disabled={loading} // Disable form while loading
              >
                <option value="good">Good</option>
                <option value="fair">Fair</option>
                <option value="needs_repair">Needs Repair</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Total Quantity</Form.Label>
              <Form.Control
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                min="1"
                required
                disabled={loading} // Disable form while loading
              />
            </Form.Group>

            <Button 
              variant="primary" 
              type="submit" 
              className="w-100 mt-2"
              disabled={loading} // Disable button while loading
            >
              {loading ? 'Adding...' : 'Add Equipment'}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default AddEquipmentForm;