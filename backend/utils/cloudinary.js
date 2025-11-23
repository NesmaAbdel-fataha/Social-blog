const cloudinary = require("cloudinary");

cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
})

//cloudinary upload image
const cloudinaryUploadImage = async(fileToUpload)=>{
    try{
        
        const data = await cloudinary.uploader.upload(fileToUpload,{
            resource_type: 'auto',
        })
return data;
    }
    catch(err){
return err
    }
}

//cloudinary remove image
const cloudinaryRemoveImage = async(imagePublicId)=>{
    try{
        const result = await cloudinary.uploader.destroy(imagePublicId);
       return result;
    }
    catch(err){
return err
    }
}

//cloudinary remove multiple image
const cloudinaryRemoveMultipleImage = async(PublicIds)=>{
    try{
        const result = await cloudinary.v2.api.delete_resources(PublicIds);
       return result;
    }
    catch(err){
return err
    }
}

module.exports = {
    cloudinaryUploadImage,
    cloudinaryRemoveImage,
    cloudinaryRemoveMultipleImage
}





