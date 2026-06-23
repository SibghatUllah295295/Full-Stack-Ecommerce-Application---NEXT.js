import { stripe } from '@/lib/stripe';
import Link from 'next/link';

// Dynamically import Confetti to ensure it only loads on client side
import Confetti from '@/components/DisplayConfetti';

export default async function OrderPage({ searchParams }: { searchParams: any }) {
    const { success, session_id } = searchParams;

    if (success === '1' && session_id) {
        const session: any = await stripe.checkout.sessions.retrieve(session_id);
        const paymentIntent: any = await stripe.paymentIntents.retrieve(session.payment_intent);

        const paymentId = paymentIntent.id;
        const amount = paymentIntent.amount_received / 100;

        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
                <div className="w-full max-w-md bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                    {/* Header */}
                    <Confetti />
                    <div className="bg-blue-600 p-6 text-center">
                        <h1 className="text-3xl font-bold text-white">Order Confirmed!</h1>
                        <p className="text-blue-100 mt-2">Thank you for shopping with OSLO FURNITURES</p>
                    </div>

                    {/* Order Details */}
                    <div className="p-6 space-y-4">
                        <div className="space-y-1">
                            <h2 className="text-lg font-semibold text-gray-700">Order Summary</h2>
                            <div className="border-t border-gray-200 pt-2"></div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <p className="text-sm text-gray-500">Payment ID</p>
                            <p className="font-medium break-all">
                                {paymentId}
                            </p>
                            <div>
                                <p className="text-sm text-gray-500">Amount</p>
                                <p className="font-medium">{amount} AED</p>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div>
                                <p className="text-sm text-gray-500">Customer Name</p>
                                <p className="font-medium">{session.customer_details?.name || 'Not provided'}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Email</p>
                                <p className="font-medium">{session.customer_details?.email}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Phone</p>
                                <p className="font-medium">{session.customer_details?.phone || 'Not provided'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="bg-gray-50 px-6 py-4 text-center">
                        <p className="text-sm text-gray-600">
                            Need help? Contact us at <a href="mailto:arslan@gmail.com" className="text-blue-600 hover:underline">arslan@gmail.com</a>
                        </p>
                        <p className="text-xs text-gray-400 mt-2">
                            Your order details have been sent to your email
                        </p>
                    </div>
                    <div className='flex justify-center items-center'>
                        <Link href='/'>
                            <button className='bg-blue-500 p-2 border border-transparent rounded-md text-white font-semibold relative bottom-2'>
                                Shop More
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return <div>Order not found.</div>;
}