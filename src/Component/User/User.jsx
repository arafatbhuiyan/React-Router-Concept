import React from 'react';
import { useLoaderData } from 'react-router';

const User = () => {
    const user = useLoaderData()
    console.log(user);
    
    return (
        <div>
            <h1 className=' text-4xl text-pink-600 text-center mt-4'>This is a User</h1>
        </div>
    );
};

export default User;