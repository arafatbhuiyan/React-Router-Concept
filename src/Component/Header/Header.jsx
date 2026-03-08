import React from "react";
import { Link, NavLink } from "react-router";

const Header = () => {
  return (
    <div>
      <h1 className=" text-8xl text-center">This is Header</h1>
      <div className=" text-center">
        <nav className=" inline-flex justify-center items-center gap-6 font-bold mt-4 px-5 py-2 border rounded-2xl">
          <NavLink to="/" className={({isActive}) => isActive ? 'text-amber-600' : ""}>Home</NavLink>
          <NavLink to="/mobile" className={({isActive}) => isActive ? 'text-amber-600' : ""} >Mobile</NavLink>
          <NavLink to="/laptop" className={({isActive}) => isActive ? 'text-amber-600' : ""}>Laptop</NavLink>
          <NavLink to="/user" className={({isActive}) => isActive ? 'text-amber-600' : ""}>User</NavLink>
          <NavLink to="/user2" className={({isActive}) => isActive ? 'text-amber-600' : ""}>User2</NavLink>
        </nav>
      </div>
    </div>
  );
};

export default Header;
