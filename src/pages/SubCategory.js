import React from 'react';
import SubCategoryContainer from '../Components/SubCategory/SubCategoryContainer';

/**
 * @description SubcategoryPage component that renders the SubCategoryContainer.
 * It serves as the main entry point for managing subcategories in the application.
 * This component is used to display and manage subcategories related to a specific category.
 */

const SubcategoryPage = () => {
    return (
        <div className='p-2'>
            <h3 className="card-title mb-2">Subcategory</h3>
            <SubCategoryContainer />
        </div>
    );
}

export default SubcategoryPage;