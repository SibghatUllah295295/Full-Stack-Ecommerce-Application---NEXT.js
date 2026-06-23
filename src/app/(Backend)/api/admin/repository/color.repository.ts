import prisma from "@/lib/prisma"
import { string } from "zod";
export const createNewColor = async ({ name, value }: { name: string, value: string }) => {
    return await prisma.color.create({
        data: {
            name: name,
            value: value,
        },
    });
}

export const getAllColors = async () => {
    return await prisma.color.findMany();
}

export const getColorById = async ({ id }: { id: string }) => {
    return await prisma.color.findUnique({
        where: {
            id: id,
        },
    });
}

export const deleteColor = async ({ id }: { id: string }) => {
    return await prisma.color.delete({
        where: {
            id: id,
        },
    });
}

export const updateColor = async ({ id, name, value }: { id: string, name: string, value: string }) => {
    return await prisma.color.update({
        where: {
            id: id,
        },
        data: {
            name: name,
            value: value,
        },
    });
}