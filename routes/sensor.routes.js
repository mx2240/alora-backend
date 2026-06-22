const router = require("express").Router();
const controller = require("../controllers/sensor.controller");

router.post("/upload", controller.uploadSensors);

module.exports = router;