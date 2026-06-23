import { NextRequest } from "next/server";

import prisma from "@/lib/prisma";

const storeMail = async (req: NextRequest) => {

    const body = await req.json();
    const { email } = body;
    if (!email) {
        return Response.json({ message: "Email Is Reqruied", success: false, status: 400 });
    };
    const newsletters = await prisma.newsletter.findMany();
    const existedNewsLetter = newsletters.filter((n: any) => n.email === email);
    if (existedNewsLetter.length > 0) {
        return Response.json({
            message: "Email Already Exists",
            success: false,
            status: 400,
        });
    };
    const newsletter = await prisma.newsletter.create({
        data: {
            email: email,
        },
    });
    if (!newsletter) {
        return Response.json({
            message: "Email Not Stored",
            success: false,
            status: 400,
        });
    }

    return Response.json({
        message: "Thanks For Joining",
        success: true,
        status: 200
    });

}

export { storeMail as PATCH };