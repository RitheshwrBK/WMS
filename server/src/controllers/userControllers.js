import User from "../models/userModel.js";

export async function getUsers(req, res) {
    try{
        const users = await User.find();

        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export async function getUserById(req, res) {
    try{
        const user = await User.findOne(req.params.id);
        res.status(200).json(user);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}

export async function createUser(req res) {
    try{
        const { username, email, password } = req.body;
        const newUser = new User({ username, email, password });
        await newUser.save();
        res.status(200).json(newUser);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export async function updateUser(req, res) {
    try{
        const { username, email, password } = req.body;
        const user = await User.findOneAndUpdate(req.params.id, {
            username,
            email,
            password
        }, { new: true });
        res.status(200).json(user);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}

