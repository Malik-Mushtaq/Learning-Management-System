import React from 'react';
import { NavLink } from 'react-router-dom';
import { Drawer, List, ListItem, ListItemText } from '@mui/material';

export default function DrawerMenu() {
  return (
    <Drawer variant="permanent" anchor="left">
      <List>
        <NavLink
          to="studentlist"
          style={({ isActive }) => ({
            textDecoration: 'none',
            color: isActive ? 'blue' : 'black',
            background: isActive ? '#e0e0e0' : 'transparent',
            display: 'block',
            borderRadius: '4px',
          })}
        >
          <ListItem button>
            <ListItemText primary="Student List" />
          </ListItem>
        </NavLink>
      </List>
    </Drawer>
  );
}
