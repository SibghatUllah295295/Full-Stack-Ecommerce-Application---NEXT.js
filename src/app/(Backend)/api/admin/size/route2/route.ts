import { NextRequest, NextResponse } from "next/server";
import { getSizeById } from "../../repository/size.repository";

const getSize = async (req: NextRequest) => {
    const body = await req.json();
    const { id } = body;
    if (!id) {
        return Response.json({ message: "Id is Required", success: false, status: 400 });
    }
    const size = await getSizeById({ id: id });
    if (!size) {
        return Response.json({ message: "Size not found", success: false, status: 400 });
    }
    return Response.json({ size, success: true, status: 200 });
}

export { getSize as PATCH };