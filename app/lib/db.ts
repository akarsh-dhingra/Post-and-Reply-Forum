import { PrismaClient } from "@prisma/client";

const prismaClientSingleton=()=>{
    return new PrismaClient();
}
// @ts-ignore
const prismaClient=globalThis.prisma??prismaClientSingleton()
// @ts-ignore
if (process.env.NODE_ENV !== 'production') globalThis.prisma  = prismaClient

export default prismaClient

