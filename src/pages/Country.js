import React from "react";
import CountryContainer from "../Components/Country/CountryContainer";

/**
 * @description Country component that renders the CountryContainer.        
 * It serves as the main entry point for managing countries in the application.
 */

const Country = () => {
    return (
        <div className="p-2">
            <h3 className="card-title mb-2">Country</h3>
            <CountryContainer />
        </div>
    );
};

export default Country;

