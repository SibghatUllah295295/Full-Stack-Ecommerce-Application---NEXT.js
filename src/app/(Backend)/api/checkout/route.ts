
import Stripe from 'stripe';
import { NextRequest, NextResponse } from 'next/server';

import { stripe } from '@/lib/stripe';
import prisma from '@/lib/prisma';

const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-type, Authorization",
};

const orderApi = async (req: NextRequest) => {
    const { cartData } = await req.json();
    if (!cartData || cartData.length === 0) {
        return Response.json({ message: "Product Ids Are Required", success: false, status: 400 });
    }

    const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = [];

    cartData.forEach((product: any) => {
        line_items.push({
            quantity: product.quantity,
            price_data: {
                currency: 'aed',
                product_data: {
                    name: product.name,
                },
                unit_amount: Math.round(Number(((product.price - ((product.price * product.discount) / 100)) * 100) * product.quantity)),
            },
        })
    })

    const totalPrice = cartData.reduce((sum: any, item: any) => sum + ((item.price - ((item.price * item.discount) / 100)) * item.quantity), 0);

    const order = await prisma.order.create({
        data: {
            isPaid: false,
            name: "",
            phone: "",
            address: "",
            email: "",
            paymentId: "",
            price: Number(totalPrice),
            orderItems: {
                createMany: {
                    data: cartData.map((product: any) => ({ productId: product.id, quantity: product.quantity })),
                },
            },
        },
    });

    const session = await stripe.checkout.sessions.create({
        line_items,
        mode: "payment",
        billing_address_collection: "required",
        phone_number_collection: {
            enabled: true,
        },
        success_url: `${process.env.NEXT_PUBLIC_BASEURL}/root/order?success=1&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.NEXT_PUBLIC_BASEURL}`,
        metadata: {
            orderId: order.id,
        },
    });

    return NextResponse.json({ url: session.url }, {
        headers: corsHeaders,
    });

}

export { orderApi as POST };