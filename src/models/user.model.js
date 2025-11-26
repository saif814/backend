import { Schema } from "mongoose";
import bcrypt from "bcrypt";
import mongoose from "mongoose";


const userSchema = new Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            minLength: 3
        },

        password: {
            type: String,
            required: true,
            minLength: 6,
            maxLemgth: 50
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        }
    },
    { timestamps: true }
)


userSchema.pre("save", async function (next) {
    if(!this.isModified("password")) return next();
        this.password = await bcrypt.hash(this.password, 10);

        next();
    });

    userSchema.methods.comparePassword = async function (password) {
        return await bcrypt.compare(password, this.password);
    }
export const User = mongoose.model("User", userSchema);