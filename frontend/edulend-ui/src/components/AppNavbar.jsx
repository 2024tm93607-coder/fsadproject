// src/components/AppNavbar.jsx
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navbar, Nav, Container, NavDropdown, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { logoutUser } from '../redux/actions/authActions';

const AppNavbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  // Don't render the navbar if there's no user (e.g., on login/signup pages)
  if (!user) {
    return null;
  }

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/login');
  };

  const handleAddClick = () => {
    navigate('/add-equipment');
  };

  const isAdmin = user && user.role === 'admin';

  return (
    <Navbar bg="white" expand="lg" sticky="top" className="top-navbar shadow-sm">
      <Container fluid>
        {/* This is just a spacer to push content right */}
        <Navbar.Brand href="#home" style={{ opacity: 0, userSelect: 'none' }}>
          EduLend
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            {/* ADD BUTTON #1 (Navbar) */}
            {isAdmin && (
              <Button 
                variant="primary" 
                onClick={handleAddClick} 
                className="me-3"
              >
                + Add New Equipment
              </Button>
            )}
            
            {/* Right-aligned dropdown */}
            <NavDropdown title={user.name || 'Profile'} id="basic-nav-dropdown" align="end">
              <NavDropdown.Item onClick={handleLogout}>
                Logout
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;