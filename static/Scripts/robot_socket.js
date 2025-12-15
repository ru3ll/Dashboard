// import { setJointAngles } from "./kuka_comm.js";
var angles = [0, 0, 0, 0, 0, 0]
const socket = io("http://localhost:4900");
const sensor_data = io()

// When socket connects, tell backend to start streaming
socket.on("connect", () => {
    socket.emit("start_stream");
    console.log("Connected to backend");
});

// Receive angles and update robot model
socket.on("joint_angles", (angles2) => {
    // angles is already in radians from backend
    angles = angles2;
});

export {angles}
