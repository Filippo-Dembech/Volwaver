import express from "express";
import cors from 'cors';
import bodyParser from "body-parser";
import VolumeController from "./VolumeController.mjs";

const jsonParser = bodyParser.json();

let controller = null;

const app = express().use(cors());

app.post("/startWave", jsonParser, (req, res) => {

    if (controller) controller.stopWave();

    const { min, max, stepTime: stepTimeInSeconds, step } = req.body;

    console.log(`Waving starts :: range (${min}, ${max}), stepTime=${stepTimeInSeconds} step=${step} `)

    controller = new VolumeController({ min, max })

    const stepTime = stepTimeInSeconds * 1000;
    controller.wave({ stepTime, step })

    res.sendStatus(200);

})

app.post("/startImmediateWave", jsonParser, (req, res) => {
    console.log("intervalWave post...");
    if (controller) controller.stopWave();

    const { min, max, interval } = req.body;

    console.log(`Immediate waving starts :: range (${min}, ${max}), interval=${interval}`)

    controller = new VolumeController({ min, max })

    controller.intervalWave(interval * 1000); // convert seconds in milliseconds

    res.sendStatus(200);

})

app.post("/stopWave", jsonParser, (req, res) => {
    console.log("Waving has been stopped.")
    controller.stopWave();
    res.sendStatus(200);
})


const port = 8080;
app.listen(port, () => {
    console.log("Volume controller server is listening...");
})