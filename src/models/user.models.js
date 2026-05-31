// import mongoose, { Schema } from "mongoose";
// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";

// const userSchema = new Schema({
//     name: {
//         type: String,
//         required: true,
//     },
//     email: {
//         type: String,
//         required: true,
//         unique: true,
//         lowercase: true,
//         trim: true,
//     },
//     password: {
//         type: String,
//         required: [true, "Password is required"],
//     },
//     refreshToken: {
//         type: String,
//     },
//     // 🔍 Track expiration without external token libraries
//     forgotPasswordExpiry: {
//         type: Date
//     }
// },
// {
//     timestamps: true
// },
// );

// userSchema.pre("save", async function(next){
//     if(!this.isModified("password")) return next(); 

//     this.password = await bcrypt.hash(this.password, 10);
//     next; 
// });

// // Custom Method:
// userSchema.methods.isPasswordCorrect = async function(password){
//     return await bcrypt.compare(password, this.password);
// }

// userSchema.methods.generateAccessToken = async function(){
//     const accessToken = jwt.sign(
//         {
//             _id: this._id,
//             email: this.email,
//         },
//         process.env.ACCESS_TOKEN_SECRET,
//         {
//             expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
//         }
//     )
//     return accessToken;
// }

// userSchema.methods.generateRefreshToken = async function(){
//     const refreshToken = jwt.sign(
//         {
//             _id: this._id,
//         },
//         process.env.REFRESH_TOKEN_SECRET,
//         {
//             expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
//         }
//     )
//     return refreshToken;
// }

// export const User = mongoose.model("User", userSchema);




import mongoose, {Schema} from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: [true, "Password is required"],
    },
    refreshToken: {
        type: String,
    }
},
{
    timestamps: true
},
);

userSchema.pre("save", async function(next){
    if(!this.isModified("password")) return next;

    this.password = await bcrypt.hash(this.password, 10);
    next;
});

// Custom Method:
userSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password, this.password);
}

userSchema.methods.generateAccessToken = async function(){
    const accessToken = jwt.sign(
        {
            _id: this._id,
            email: this.email,
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
        }
    )
    return accessToken;
}

userSchema.methods.generateRefreshToken = async function(){
    const refreshToken = jwt.sign(
        {
            _id: this._id,
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
        }
    )
    return refreshToken;
}

export const User = mongoose.model("User", userSchema);


