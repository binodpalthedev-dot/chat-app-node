const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true
    },
    otp: {
        type: String,
        default:null
    },
    role: {
        type: String,
        enum: ["admin","user"],
        default: "user"
    },
    status: {
        type: String,
        enum: ["active","inactive"],
        default: "active"
    }
}, {timeStamps: true});

UserSchema.pre('save', async function() {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
});

module.exports = mongoose.model("User", UserSchema);