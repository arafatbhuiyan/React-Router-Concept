import React from 'react';
import { Link } from 'react-router';

const Header = () => {
    return (
        <div>
            <h1>This is Header</h1>
            <nav className=' font-bold'>
               <Link to="/">Home</Link>
               <Link to="/mobile">Mobile</Link>
               <Link to="/laptop">Laptop</Link>
               
            </nav>
        </div>
    );
};

export default Header;