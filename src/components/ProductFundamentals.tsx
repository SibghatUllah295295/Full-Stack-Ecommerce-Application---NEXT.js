'use client';
import React, { useState } from 'react';

import useLanguage from '@/hooks/useLanguageModal';

const ProductFundamentals = ({ product }: { product: any }) => {
    const [selectedValue, setSelectedValue] = useState<number>(1);
    const languageModal: any = useLanguage();
    const items: any = [{
        name: languageModal.language ? 'Description' : 'الوصف',
        value: 1,
    },
    {
        name: languageModal.language ? 'Warranty' : 'الضمان',
        value: 2,
    },
    {
        name: languageModal.language ? 'Delivery Time' : 'وقت التوصيل',
        value: 3,
    }
    ];
    return (
        <div className='flex flex-col'>
            <div className='flex flex-row gap-4'>
                {
                    items.map((item: any, index: any) => {
                        return (
                            <button key={index} className={`${selectedValue === item.value ? 'bg-blue-900 hover:bg-blue-900' : ''} border cursor-pointer border-transparent p-3 bg-blue-500 text-white shadow-2xl hover:bg-blue-400 active:bg-blue-800`}
                                onClick={() => setSelectedValue(item?.value)}
                            >
                                {item?.name}
                            </button>
                        )
                    })
                }
            </div>
            <div className='border border-blue-500 min-h-[500px]'>
                {
                    selectedValue === 1
                        ?
                        <div className='p-5 flex flex-col gap-2'>
                            <h2 className='text-red-600'>{languageModal.language ? 'Description:' : 'الوصف:'}</h2>
                            <p className='ml-5 text-blue-500'>{product.description}</p>
                        </div>
                        :
                        selectedValue === 2
                            ?
                            <div className='p-5 flex flex-col gap-2'>
                                <h2 className='text-red-600'>{languageModal.language ? 'Warranty:' : 'الضمان:'}</h2>
                                <p className='ml-5 text-blue-500'>{languageModal.language ? '1 year warranty on mechanical components against defects' : 'ضمان سنة وحدة على المكونات الميكانيكية ضد العيوب'}</p>
                            </div>
                            :
                            <div className='p-5 flex flex-col gap-2'>
                                <h2 className='text-red-600'>{languageModal.language ? 'Delivery Time:' : 'وقت التوصيل:'}</h2>
                                <p className='ml-5 text-blue-500'>{languageModal.language ? '7 - 6 working days from order confirmation' : 'من 6 إلى 7 أيام عمل من تأكيد الطلب'}</p>
                            </div>
                }
            </div>
        </div>
    )
}

export default ProductFundamentals