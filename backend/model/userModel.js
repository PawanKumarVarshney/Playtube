import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String
    },
    photoUrl: {
        typeString,
        default: ""
    },
    channel: {
        type: mongoose.Scheema.Type.ObjectId,
        ref: "Channel"
    }
}, { timestamp: true })

const User = mongoose.model("User", userSchema)