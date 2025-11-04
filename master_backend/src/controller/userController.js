import e, { json } from "express";
import userServices from "../Service/userServices.js";

const userController = {

    async getUser(req, res) {
        try {
            const users = await userServices.getAllUsers();
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch users' });
        }

    },
    
    // CREATE USER
    async createUser(req, res){
        try {
            const user = await userServices.createUser(req.body)
            res.status(201).json({message:'user create successful', user})
        } catch (error) {
            res.status(400).json({error:error.message})
        }
    },
     //UPDATE
        async updateUser(req, res) {
            try {
                const { id } = req.params;
                const updatedUser = await userServices.updateUser(id, req.body);
                res.json({
                    message: "User updated successfully",
                    updatedUser
                });
            } catch (error) {
                res.status(400).json({ error: "Failed to update user" });
            }
        },

    //DELET 
       async deleteUser(req, res) {
    try {
        const { id } = req.params;

        const deletedUser = await userServices.deleteUser(id);

        res.json({
            message: "User delete successful",
            deletedUser
        });
        
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
},

    //register
  async register(req, res) {
        try {
            const user = await userServices.register(req.body);
            res.json({ message: "Register successful", user });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },


    //login
    async login(req, res) {
        try {
            const data = await userServices.login(req.body);
            res.json({
                message: "Login successful",
                token: data.token,
                user: data.user
            });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

    //  Protected Route Example
    async profile(req, res) {
        res.json({ message: "Profile matched", user: req.user });
    }

}
export default userController;