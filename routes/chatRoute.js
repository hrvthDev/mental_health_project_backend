const express = require("express");
const ensureAuth = require("../middleware/ensureAuth.js")
const chatHandler = require("../controller/chatController.js");


const router = express.Router();

router.post("/", ensureAuth, chatHandler);

module.exports = router;
