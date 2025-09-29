/** 
 * @description This module provides functions to interact with the city API.
 * It includes functions to get, add, update, and delete city records.
 * @requires axios for making HTTP requests.
 
 */

import React from 'react';
import CityContainer from '../Components/City/CityContainer';

const CityPage = () => {
    return (
        <div className="p-2">
            <h3 className="card-title mb-2">City</h3>
            <CityContainer />
        </div>
    );
}

export default CityPage;