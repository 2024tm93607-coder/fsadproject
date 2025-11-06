// src/components/Sidebar.jsx
import React from 'react';
import { Nav } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import { HouseDoorFill, PlusSquareFill, CardChecklistFill } from 'react-bootstrap-icons';
import { useSelector } from 'react-redux';

const Sidebar = () => {
  const { user } = useSelector((state) => state.auth);

  if (!user) {
    return null; // Don't show sidebar on login/signup
  }
  
  const isAdmin = user.role === 'admin';

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        EduLend
      </div>
      <Nav className="flex-column sidebar-nav">
        <Nav.Link as={NavLink} to="/equipment">
          <HouseDoorFill /> Dashboard
        </Nav.Link>
        
        {isAdmin && (
          <Nav.Link as={NavLink} to="/add-equipment">
            <PlusSquareFill /> Add Equipment
          </Nav.Link>
        )}

        {/* You can add these later when you build those features */}
        {/*
        <Nav.Link as={NavLink} to="/bookings">
          <CardChecklistFill /> Bookings
        </Nav.Link>
        <Nav.Link as={NavLink} to="/approve-requests">
          <CardChecklistFill /> Approve Requests
        </Nav.Link>
        */}
      </Nav>
    </div>
  );
};

export default Sidebar;