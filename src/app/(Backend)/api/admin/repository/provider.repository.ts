import prisma from "@/lib/prisma";
import { string } from "zod";

export const createProvider = async ({ name, companyName, email, phone }: { name: string, companyName: string, email: string, phone: string }) => {
    return await prisma.provider.create({
        data: {
            name: name,
            companyName: companyName,
            email: email,
            phone: phone,
        }
    });
}

export const allProviders = async () => {
    return await prisma.provider.findMany();
}

export const editProvider = async ({ id, name, companyName, email, phone }
    :
    { id: string, name: string, companyName: string, email: string, phone: string }) => {
    return await prisma.provider.update({
        where: {
            id: id,
        },
        data: {
            name: name,
            companyName: companyName,
            email: email,
            phone: phone,
        },
    });
}

export const removeProvider = async ({ id }: { id: string }) => {
    return await prisma.provider.delete({
        where: {
            id: id,
        },
    });
}

export const getProviderById = async ({ id }: { id: string }) => {
    return await prisma.provider.findUnique({
        where: {
            id: id,
        },
    });
}