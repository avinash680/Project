import mongoose  from "mongoose";


const userSchema = new mongoose.Schema({

  name: String,
  gmail: String,
  description: String

});

const User = mongoose.model('User', userSchema);



export default mongoose.model("User", userSchema);