const express = require("express");
const getUser = require("../controller/userController.js");
const ensureAuth = require("../middleware/ensureAuth.js");


const router = express.Router();

router.get("/", ensureAuth, getUser);

module.exports = router;
