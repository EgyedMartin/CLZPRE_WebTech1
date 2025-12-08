// src/components/Menu.jsx
import React from 'react';

function Menu({ setActivePage }) {
  return (
    <nav>
      <ul className="menu-bar">
        <li className="menu-item">
          <a href="#" onClick={() => setActivePage('list')}>📋 Termékek Listázása</a>
        </li>
        <li className="menu-item">
          <a href="#" onClick={() => setActivePage('add')}>➕ Új Termék Felvitele</a>
        </li>
      </ul>
    </nav>
  );
}

export default Menu;