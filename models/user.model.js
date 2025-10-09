import mongoose from "mongoose";
import bcrypt from "bcrypt";

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Input your name"],
      trim: true,
      minLength: 3,
      maxLength: 50,
    },
    email: {
      type: String,
      required: [true, "Input your email"],
      unique: true,
      match: /^\S+@\S+$/,
      trim: true,
    },
    password: { type: String, required: true, minLength: 3, maxLength: 50 },
  },
  { timestamps: true }
);

UserSchema.pre("save", async function (next) {
    //only hash if this is modified or is new
  if (!this.isModified("password")) return next();
  try {
    //generate salt number
    const salt = await bcrypt.genSalt(12);
    //hashPassword
    const hashedPassword = await bcrypt.hash(this.password, salt);
    //store hashed password by replacing the plain password with the hashed password
    this.password = hashedPassword;
    next()
  } catch (error) {
    next(error)
  }

});

const User = mongoose.model("User", UserSchema);
export default User;