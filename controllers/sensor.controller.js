const { pushSensors } = require("../services/firebase.service");

exports.uploadSensors = async (req, res) => {
    try {
        const { houseId, temp, hum, light, rain, human } = req.body;

        await pushSensors(houseId, {
            temp,
            hum,
            light,
            rain,
            human
        });

        res.json({ message: "Sensors updated" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};