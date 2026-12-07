const multer = require("multer");
const fs = require("fs");
const path = require("path");

const createFileUploadMiddleware = (type) => {
  let allowedTypes = [];
  let maxSize = 0;
  let folderName = "";

  if (type == "product") {
    ((allowedTypes = ["image/jpeg", "image/jpg", "image/png"]),
      (maxSize = 1024 * 1024 * 5)); // 5MB
    folderName = "products";
  }

  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      let uploadPath = path.join(__dirname, "../../", `upload/${folderName}`);
      //   const uploadPath = `./uploads/${folderName}`;
      fs.mkdirSync(uploadPath, { recursive: true });
      cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
      //   crypto.randomBytes(16, function (err, raw) {
      //     if (err) return cb(err);
      //     cb(null, file.fieldname + "-" + raw.toString("hex"));
      //   });

      const ext = path.extname(file.originalname);
      const fileMiddleName = Date.now();
      cb(null, file.fieldname + "-" + fileMiddleName + ext);
    },
  });

  return multer({
    storage,
    limits: { fileSize: maxSize },
  });
};

// console.log(__dirname);

module.exports = createFileUploadMiddleware;
