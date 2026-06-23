import React from 'react';

import { getAllCategories } from '@/server/actions/getAllCategories';
import DisplayCategories from '@/components/DisplayCategories';
const Categories = async () => {
    const categories = await getAllCategories();

    return (
        <div>
            <DisplayCategories
                categories={categories}
            />
        </div>
    )
}

export default Categories;