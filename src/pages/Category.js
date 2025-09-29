import React from 'react';
import CategoryContainer from '../Components/Category/CategoryContainer';

/**
 * 
 * @description CategoryPage component that renders the CategoryContainer.  
 * It serves as the main entry point for managing categories in the application. 
 */
const CategoryPage = () => {
    return (
        <div className='p-2'>
            <h3 className="card-title mb-2">Category</h3>
            <CategoryContainer />
        </div>
    );
}

export default CategoryPage;