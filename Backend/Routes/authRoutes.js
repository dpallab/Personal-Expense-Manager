const express = require('express');
const multer = require('multer');
const authController = require('../Controllers/authController');
const router = express.Router();

const store = multer.diskStorage({
    destination: function (req, file, cd) {
        cd(null, 'Uploads/')
    },

    filename: function (req, file, cd) {
        cd(null, Date.now() + "-" + file.originalname);
    }
})
const upload = multer({ storage: store });

router.post("/register", upload.single('image'), authController.register);
router.post("/login", authController.login);

module.exports = router;