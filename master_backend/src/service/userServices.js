import { PrismaClient } from "@prisma/client";

import bcrypt from "bcryptjs";

import {generateToken}  from '../middleware/jwt.js';


const prisma = new PrismaClient();



const userServices = {
    async getAllUsers() {
        return await prisma.user.findMany();
    },
        //USER CREATE
    async createUser(data) {
        const existingUser = await prisma.user.findUnique({
            where: { email: data.email }
        });

        if (existingUser) {
           throw new Error('email already exists')
        }

        const newUser = await prisma.user.create({
            data
        });

        return newUser;
    },

        //USER UPDATE
       async updateUser(id, data){
        return await prisma.user.update({
            where:{id:Number(id)},
            data:{
                name: data.name,
                email:data.email
            }
        })
       },

       //DELET 
       async deleteUser(id, data){
         try {
            const deleted = await prisma.user.delete({
                where:{id:Number(id)}
            })
            return deleted;
         } catch (error) {
            throw new Error("user not found")
         }
       },


         //  REGISTER
    async register(data) {
        const exists = await prisma.user.findUnique({
            where: { email: data.email }
        });

        if (exists) { m
            throw new Error("User already exists");
        }

        const hashed = await bcrypt.hash(data.password, 10);

        const user = await prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: hashed
            }
        });

        return user;
    },

    //  LOGIN
    async login(data) {
        const user = await prisma.user.findUnique({
            where: { email: data.email }
        });

        if (!user) {
            throw new Error("Invalid email or password");
        }

        const match = await bcrypt.compare(data.password, user.password);
        if (!match) {
            throw new Error("Invalid email or password");
        }

        const token = generateToken({
            id: user.id,
            email: user.email
        });

        return { token, user };
    }
}
export default userServices;

