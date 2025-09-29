import React from 'react';
import StateContainer from '../Components/State/StateContainer';

/**
 * @description State component that renders the StateContainer.    
 * It serves as the main entry point for managing states in the application.
 */

const State = () => {

    return (
        <div className="p-2">
            <h3 className="card-title mb-2">State</h3>
            <StateContainer />
        </div>
    );
};

export default State;
