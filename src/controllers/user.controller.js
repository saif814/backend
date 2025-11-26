import { User } from "../models/user.model.js";

const registerUser = async (req, res) => {
    try {
        const { username, password, email } = req.body;

        if(!username || !password || !email) {
            return res.status(400).json({ message: "All fields are required" })
        }

        const existingUser = await User.findOne({ $or: [ { username }, { email } ] });
        if(existingUser) {
            return res.status(409).json({ message: "Username or email already in use" });
        }

        const user = await User.create({ username, password, email });
        return  res.status(201).json({ message: "User registered successfully", user });

        res.status(201).json({ message: "User registered successfully", user: user._id, username: user.username, email: user.email });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

const loginUser = async (req, res) => {
    try {

        const { email, password } = req.body;

        const user = await User.findOne({
            email: email.tolowercase()
        });

        if(!user) return res.status(404).json({ message: "User not found" });
        const isMatch = await user.comparePassword(password);
        if(!isMatch) return res.status(400).jason({ message: "Invalid credentials" });

        res.status(200).json({ 
            message: "Login successful",
            user: { 
                id: user._id, 
                username: user.username, 
                email: user.email
            }
        })
    } catch (error) {
        res.status(500).json({ 
            message: "Server error"
        });
    }
}


const logoutUser = async (req, res) => {
    try {
        const {email} = req.body;
        const user = await User.findOne({ email});
        if(!user) return res.status(404).json({ message: "User not found" });

        res.status(200).json({ message: "Logout successful" });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
}
export {   
    registerUser,
    loginUser,
    logoutUser
};