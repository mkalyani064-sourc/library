import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true, 
      trim: true 
    },
    email: { 
      type: String, 
      required: true, 
      unique: true, 
      lowercase: true 
    },
    password: { 
      type: String, 
      required: true,
      minlength: 6
    },
    confirmPassword: { 
      type: String, 
      required: true,
      minlength: 6
    },
    phone: { 
      type: String, 
      required: true 
    },
    country: { 
      type: String, 
      default: "India" 
    }
  },
  { timestamps: true }
);

// Optional: remove confirmPassword before saving to DB (recommended)
userSchema.pre("save", function (next) {
  if (this.isModified("password") && this.password === this.confirmPassword) {
    this.confirmPassword = undefined; // remove from DB
  }
  next();
});

export default mongoose.model("User", userSchema);
