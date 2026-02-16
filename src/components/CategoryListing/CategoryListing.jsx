import React from 'react';
import './CategoryListing.css';

const CategoryListing = ({ categories = [] }) => {
    if (!categories || categories.length === 0) {
        return null;
    }

    return (
        <section className="category-listing-container" aria-label="Product Categories">
            <div className="category-list">
                {categories.map((category) => (
                    <div key={category.id} className="category-item">
                        <div className="category-icon" aria-hidden="true">
                            {category.icon}
                        </div>
                        <span className="category-name">{category.name}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CategoryListing;
