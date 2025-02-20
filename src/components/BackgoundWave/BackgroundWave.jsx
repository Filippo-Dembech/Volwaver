import Wave from "react-wavify";

export default function BackgroundWave({ isWaving }) {
    return (
            <Wave fill="#8400db" paused={!isWaving} style={{
                position: "absolute",
                bottom: 0,
                zIndex: 1,
                height: "50%",
            }} options={{
                amplitude: 40,
                speed: 0.2
            }}/>
    )
}