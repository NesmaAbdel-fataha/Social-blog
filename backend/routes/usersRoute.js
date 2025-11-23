const router = require("express").Router()


const { getAllUsersCtrl, getUserProfileCtrl, updateUserProfileCtrl, getAllUsersCountCtrl, profilePhotoUploadCtrl, deleteUserProfileCtrl } = require("../controllers/usersController")
const {  verifyTokenAndAdmin,verifyTokenAndOnlyUser,verifyToken, verifyTokenAndAuthorization} = require("../middlewares/verifyToken")
const validateOBjectId = require("../middlewares/validateObjectId")
const photoUpload = require("../middlewares/photoUpload")

router.route("/profile").get(verifyTokenAndAdmin,getAllUsersCtrl)
// /api/users/profile/:id
router.route("/profile/:id")
         .get(validateOBjectId,getUserProfileCtrl)
         .put(validateOBjectId,verifyTokenAndOnlyUser,updateUserProfileCtrl)  
         .delete(validateOBjectId,verifyTokenAndAuthorization,deleteUserProfileCtrl)   
//1 --> multer                                        2-profilepho...upl..ctrl
         router.route("/profile/profile-photo-upload")
         .post(verifyToken,photoUpload.single("image"),profilePhotoUploadCtrl)

 router.route("/count").get(verifyTokenAndAdmin,getAllUsersCountCtrl)

module.exports = router

















