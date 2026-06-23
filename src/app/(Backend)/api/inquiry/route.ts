import prisma from '@/lib/prisma';

const createInquiry = async (request: Request) => {
    try {
        const { name, company, email, phone, message } = await request.json();

        // Validation
        if (!name || !email || !message) {
            return Response.json({
                message: "Name, email and message are required",
                success: false,
                status: 400,
            })
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return Response.json({
                message: "Invalid Email",
            });
        }
        const allInquiries = await prisma.inquiry.findMany();
        const existedInquiry = allInquiries.filter((inq: any) => inq.email === email);
        if (existedInquiry.length > 0) {
            return Response.json({
                message: "Inquiry with this Email already exists",
                success: false,
                status: 400
            });
        };
        // Create inquiry in database
        const inquiry = await prisma.inquiry.create({
            data: {
                name,
                companyName: company || null,
                email,
                phone: phone || null,
                message
            }
        });

        if (!inquiry) {
            return Response.json({
                message: "Inquiry is not submitted",
                success: false,
                status: 400,
            })
        }

        return Response.json({
            message: "Thanks For Your Inquiry We will reach out you shortly",
            success: true,
            stauts: 200,
        });

    } catch (error: any) {
        if (error.code === 'P2002') {
            return Response.json(
                {
                    message: "An Inquiry with this Email already exists",
                    success: false,
                    status: 500
                }
            );
        }
        return Response.json({
            message: "Internal Server Error",
            success: false,
            status: 500,
        });
    }
}

export { createInquiry as POST };