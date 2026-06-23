import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken } from "@/server/services/jwtToken";
import { allProviders, createProvider as createNewProvider, getProviderById, removeProvider } from "../repository/provider.repository";

const getAllProviders = async (req: NextRequest) => {
    const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken.isAdmin) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }
    const providers = await allProviders();
    if (!providers) {
        return Response.json({ message: "Providers not found", success: false, status: 400 });
    }
    return Response.json({ providers, success: true, status: 200 });
}

const createProvider = async (req: NextRequest) => {
    const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken.isAdmin) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }
    const body = await req.json();
    const { name, companyName, email, phone } = body;
    if (!name) {
        return Response.json({ message: "Name is required", success: false, status: 400 });
    };
    if (!companyName) {
        return Response.json({ message: "Company Name is required", success: false, status: 400 });
    };
    if (!email) {
        return Response.json({ message: "email is required", success: false, status: 400 });
    };
    if (!phone) {
        return Response.json({ message: "Phone Number is required", success: false, status: 400 });
    };

    const newProvider = await createNewProvider({ name: name, companyName: companyName, email: email, phone: phone });
    if (!newProvider) {
        return Response.json({ message: "Provider is not created", success: false, status: 400 });
    }
    return Response.json({ message: "Provider Created Successfully", success: true, status: 200 });
}

const deleteProvider = async (req: NextRequest) => {
    const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken.isAdmin) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }
    const body = await req.json();
    const { id } = body;
    if (!id) {
        return Response.json({ message: "Id is required", success: false, status: 400 });
    }
    const deletedProvider = await removeProvider({ id: id });
    if (!deletedProvider) {
        return Response.json({ message: "Provider is not deleted", success: false, status: 400 });
    };
    return Response.json({ message: "Provider Deleted Successfully", success: true, status: 200 });
}

const getProvider = async (req: NextRequest) => {
    const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken.isAdmin) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }
    const body = await req.json();
    const { id } = body;
    if (!id) {
        return Response.json({ message: "Id is required", success: false, status: 400 });
    };
    const provider = await getProviderById({ id: id });
    if (!provider) {
        return Response.json({ message: "Provider Not Found", success: false, status: 404 });
    }
    return Response.json({ provider, success: true, status: 200 });
}

export { getAllProviders as GET, createProvider as POST, getProvider as PATCH, deleteProvider as DELETE };