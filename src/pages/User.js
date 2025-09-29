import React from 'react';
import UserContainer from '../Components/User/UserContainer';

/**
 * @description User component that renders the UserContainer.  
 * It serves as the main entry point for managing users in the application.
 * This component is used to display and manage user-related functionalities.
 * It includes user details, user lists, and user  features.
 */
function User() {
    return (
        <div className='p-2'>
            <h4 className="card-title mb-2">User</h4>
            <UserContainer />
        </div>
    );
}

export default User;
