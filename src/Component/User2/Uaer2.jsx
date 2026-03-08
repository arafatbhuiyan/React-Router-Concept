import React from 'react';
import { use } from 'react';

const Uaer2 = ({userPromiss}) => {

     const users = use(userPromiss)
     console.log("users 2 suspense data load", users);
     
    return (
        <div>
            <h1 className=' text-4xl text-center mt-3'>This is User 2</h1>
        </div>
    );
};

export default Uaer2;