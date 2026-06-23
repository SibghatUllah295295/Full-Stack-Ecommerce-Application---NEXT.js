import getDashboardData from '@/server/actions/getDashboardData'
import { Package, SmileIcon } from 'lucide-react';
import React from 'react'

import getOverviewData from '@/server/actions/getOverviewData';
import DataOverview from '@/components/DataOverview';
const DashboardPage = async () => {
    const body: any = await getDashboardData();
    const overviewData = await getOverviewData();
    return (
        <div className='mt-10'>
            <div className="flex justify-center items-center border border-slate-400 rounded-md m-4">
                <div className=" p-4 flex flex-row gap-3 justify-center items-center">
                    <div className="flex flex-col gap-2 border border-slate-600 rounded-md p-3">
                        <h1 className="flex flex-row justify-between font-semibold text-2xl items-center gap-6">Total Revenue AED</h1>
                        <p className="font-bold text-xl flex justify-center items-center">{body.totalRevenue}</p>
                    </div>
                    <div className="flex flex-col gap-2 border border-slate-600 rounded-md p-3 justify-center items-center">
                        <h1 className="flex flex-row justify-between font-semibold text-2xl items-center gap-6">Total Sales <SmileIcon /></h1>
                        <p className="font-bold text-xl">+{body.sales}</p>
                    </div>
                    <div className="flex flex-col gap-2 border border-slate-600 rounded-md p-3 justify-center items-center">
                        <h1 className="flex flex-row justify-between font-semibold text-2xl items-center gap-6">Products in Stock <Package /></h1>
                        <p className="font-bold text-xl">{body.stockProducts}</p>
                    </div>
                </div>
            </div>
            <div className='mt-10 p-3'>
                <h1 className='text-2xl font-semibold mb-10'>Analytics</h1>
                <DataOverview
                    data={overviewData}
                />
            </div>
        </div>
    )
}

export default DashboardPage