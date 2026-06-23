import React from 'react'

const Heading = ({ title, description }: { title: string, description: string }) => {
    return (
        <div className='flex flex-col gap-1 p-2 w-[30%]'>
            <h1 className='text-3xl font-bold '>{title}</h1>
            <small className='bg-slate-400 p-0.5 w-[200px]'>{description}</small>
        </div>
    )
}

export default Heading