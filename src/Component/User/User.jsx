import React from 'react';
import { useLoaderData } from 'react-router';
import UserSingle from '../UserSingle/UserSingle';

const User = () => {
    const user = useLoaderData()
    
    
    return (
        <div className='mt-10 space-y-10'>
            {
                user.map(userSingle => <UserSingle key={userSingle.id} userSingle={userSingle}></UserSingle>)
            }
        </div>
    );
};

export default User;