const asyncHandler = require("express-async-handler");
const {User, validateUpdateUser} = require("../models/User");
const bcrypt = require("bcryptjs")
const path = require("path");
const fs = require("fs")
const {cloudinaryUploadImage,cloudinaryRemoveImage,cloudinaryRemoveMultipleImage} = require("../utils/cloudinary");
const {Comment} = require("../models/Comment");
const {Post} = require("../models/Post");
/**
 * @desc Get All Users Profile
 * @route /api/users/profile
 * @method Get
 * @access private(only admin)
 */
module.exports.getAllUsersCtrl = asyncHandler(async(req,res)=>{
   // console.log(req.headers.authorization.split(" ")[1])
 
const users = await User.find().select("-password").populate("posts");
res.status(200).json(users);
})
/////////////////////////////////////////////////////////////////////////////////
/**
 * @desc Get  User Profile
 * @route /api/users/profile/:id
 * @method Get
 * @access public
 */
module.exports.getUserProfileCtrl = asyncHandler(async(req,res)=>{
   // console.log(req.headers.authorization.split(" ")[1])
 
const user = await User.findById(req.params.id).select("-password").populate("posts");
if(!user){
   return res.status(200).json({message: "user not found"})
}
res.status(200).json(user)
})


/////////////////////////////////////////////////////////////////////////////////
/**
 * @desc Update  User Profile
 * @route /api/users/profile/:id
 * @method Put
 * @access private (only user himself)
 */
module.exports.updateUserProfileCtrl = asyncHandler(async(req,res)=>{
   const {error} = validateUpdateUser(req.body);
  if(error){
   return res.status(400).json({message: error.details[0].message})
  }
  if(req.body.password){
const salt = await bcrypt.genSalt(10);
req.body.password = await bcrypt.hash(req.body.password, salt)
  }
const updatedUser = await User.findByIdAndUpdate(req.params.id , {
$set:{username: req.body.username,password:req.body.password,boi: req.body.boi}},{new:true}.select("-password"))

res.status(200).json(updatedUser)
})

/**
 * @desc Get  User Count
 * @route /api/users/count
 * @method Get
 * @access private (only admin)
 */
module.exports.getAllUsersCountCtrl = asyncHandler(async(req,res)=>{
   // console.log(req.headers.authorization.split(" ")[1])
 
const count = await User.count();
res.status(200).json(count);
})
/**/////////////////////////////////////// Upload Profile Photo */
/**
 * @desc profile photo upload
 * @route /api/users/profile-photo-upload
 * @method Post
 * @access private (only logged in user)
 */
module.exports.profilePhotoUploadCtrl = asyncHandler(async (req,res)=>{
   if(!req.file){
      return res.status(400).json({message : "no file provided"})
   }
//2-get the path to the image
const imagePath = path.join(__dirname, `../images/${req.file.filename}`)
//3-upload to cloudinary -->
const result = await cloudinaryUploadImage(imagePath)
console.log(result)
//4-get the user from db
const user = await User.findById(req.user.id);
//5-delete the old profile photo if exist
if(user.profilePhoto.publicId !== null){
   await cloudinaryRemoveImage(user.profilePhoto.publicId)
}
//6-change the profilePHoto field in the db
user.profilePhoto = {
   url: result.secure_url,
   publicId: result.public_id,
}
await user.save();
   //7-send response to client
res.status(200).json({message: "your profile photo uploaded successfully",profilePhoto: {
   url:result.secure_url,publicId: result.public_id}})
   //8-remove image from the server
fs.unlinkSync(imagePath)
});

/**/////////////////////////////////////// */
/**
 * @desc Delete User Profile (Account)
 * @route /api/users/profile/:id
 * @method DELETE
 * @access private (only admin or user himself)
 */

module.exports.deleteUserProfileCtrl = asyncHandler(async (req,res)=>{
//1. get the user from db
const user = await User.findById(req.params.id);
if(!user){
   return res.status(404).json({message : "user not found"})
}


//2. get all posts from db
const posts = await Post.find({user : user._id});
//3. get the public ids from the posts
const publicIds = posts?.map((post) => post.image.publicId);
//4. delete all posts image from cloudinary that belong to this user
if(publicIds?.length > 0 ) {
   await cloudinaryRemoveMultipleImage(publicIds);
}
//5. delete the profile picture from clodinary
await cloudinaryRemoveImage(user.profilePhoto.publicId)
// 6.  delete user posts & comments
await Post.deleteMany({user: user._id});
await Comment.deleteMany({user : user._id});
//7. delete the user himself
await User.findByIdAndDelete(req.params.id);
//8. send aresponse to the client
res.status(200).json({message: "your profile has been deleted"})
})


















