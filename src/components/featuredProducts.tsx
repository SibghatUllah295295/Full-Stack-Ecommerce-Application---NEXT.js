import React from 'react';

import { getFeaturedProducts } from '@/app/(Backend)/api/repository/product.repository';
import DisplayProducts from './DisplayProducts';
import Title from './Title';
const FeaturedProducts = async () => {
    const featuredProducts: any = await getFeaturedProducts();
    if (!featuredProducts || featuredProducts.length === 0) {
        return '';
    }

    return (
        <div className='mb-10 bg-slate-200 p-4 md:p-6'>
            <Title
                title='Featured Products'
                desc='View our Featured Products'
                aTitle="المنتجات المميزة"
                aDesc="شوف منتجاتنا المميزة"
            />
            {
                featuredProducts && featuredProducts.length > 0
                    ?
                    <DisplayProducts products={featuredProducts} />
                    :
                    'Featured Products Not Found'
            }
        </div>
    )
}

export default FeaturedProducts;