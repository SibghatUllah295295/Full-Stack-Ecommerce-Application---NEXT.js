import Stripe from 'stripe';
import { headers } from 'next/headers';
import { NextResponse } from 'next/server';

import { stripe } from '@/lib/stripe';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
    const body = await req.text();
    const signature = (await headers()).get("Stripe-Signature") as string;

    let event: Stripe.Event;

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET!
        )
    } catch (error: any) {
        return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 });
    }
    const session = event.data.object as Stripe.Checkout.Session;

    if (event.type === 'checkout.session.completed') {

        const address = session?.customer_details?.address;
        const addressComponents = [
            address?.line1,
            address?.line2,
            address?.city,
            address?.state,
            address?.postal_code,
            address?.country,
        ]
        const addressString = addressComponents.filter((c) => c !== null).join(', ');
        const customerDetails = session.customer_details;
        const paymentIntent: any = session.payment_intent as Stripe.PaymentIntent; // Now accessible
        const name: string = customerDetails?.name as string;
        const phone: string = customerDetails?.phone as string;
        const email: string = customerDetails?.email as string;

        const order: any = await prisma.order.update({
            where: {
                id: session?.metadata?.orderId,
            },
            data: {
                isPaid: true,
                name: name,
                phone: phone,
                address: addressString,
                email: email,
                paymentId: paymentIntent,
            },
        });

        if (!order) {
            return new NextResponse('Order Not Found', { status: 404 });
        }

    }

    return new NextResponse(null, { status: 200 });
}