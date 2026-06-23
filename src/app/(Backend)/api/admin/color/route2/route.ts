import { NextRequest, NextResponse } from "next/server";
import { getColorById as getColorThroughId } from "../../repository/color.repository";
const getColorById = async (req: NextRequest) => {
    const body = await req.json();
    const { id } = body;
    if (!id) {
        return Response.json({ message: "Id is Required", success: false, status: 400 });
    }
    const color = await getColorThroughId({ id: id });
    if (!color) {
        return Response.json({ message: "Color not found", success: false, status: 404 });
    };
    return Response.json({ color, success: true, status: 200 });
}

export { getColorById as PATCH };