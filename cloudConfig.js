const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

class CloudinaryStorage {
  constructor(options) {
    this.cloudinary = options.cloudinary;
    this.folder = options.folder;
  }

  _handleFile(req, file, callback) {
    const upload = this.cloudinary.uploader.upload_stream(
      {
        folder: this.folder,
        allowed_formats: ["png", "jpg", "jpeg", "webp"],
      },
      (error, result) => {
        if (error) {
          callback(error);
          return;
        }

        callback(null, {
          fieldname: file.fieldname,
          originalname: file.originalname,
          encoding: file.encoding,
          mimetype: file.mimetype,
          path: result.secure_url,
          filename: result.public_id,
          size: result.bytes,
        });
      }
    );

    file.stream.pipe(upload);
  }

  _removeFile(req, file, callback) {
    this.cloudinary.uploader.destroy(file.filename, callback);
  }
}

const storage = new CloudinaryStorage({
  cloudinary,
  folder: "wanderlust_DEV",
});

module.exports = {
  cloudinary,
  storage,
};
