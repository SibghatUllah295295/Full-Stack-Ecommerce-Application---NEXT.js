'use client';
import React from 'react';

import useLanguage from '@/hooks/useLanguageModal';

const Title = ({ title, desc, aTitle, aDesc }: { title: string, desc: string, aTitle: string, aDesc: string }) => {
    const languageModal: any = useLanguage();
    return (
        <div className='flex flex-col mb-5'>
            <h1 className='text-xl md:text-2xl font-bold mb-4 md:mb-6'>{languageModal.language ? title : aTitle}</h1>
            <p className='relative bottom-5'>{languageModal.language ? desc : aDesc}</p>
        </div>
    )
}

export default Title