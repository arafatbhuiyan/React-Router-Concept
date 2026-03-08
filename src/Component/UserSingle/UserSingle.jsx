import React from "react";
import { Link } from "react-router";

const UserSingle = ({ userSingle }) => {
  const { name, username, email } = userSingle;

  return (
    <div className="text-center">
      <div className="border inline-block p-13 w-70 rounded-2xl ">
        <h1>{name}</h1>
        <h2>{username}</h2>
        <h2>{email}</h2>  
        <Link to={``} className=" text-blue-900 font-bold">Show Detils</Link>
      </div>
    </div>
  );
};

export default UserSingle;
