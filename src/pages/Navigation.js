import React from 'react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  return (
    <nav>
      <ul>
        <li><Link to="/">Layout</Link></li>
        <li><Link to="/Calender">Calender</Link></li>
      </ul>
    </nav>
  );
};

export default Navigation;
