import styles from "../style.module.css";
import { FaPlay } from "react-icons/fa";
import { useState } from "react";

export default function StartButton({ immediateData, stepData, waveSetter }) {
    const [isWaveRequestPending, setIsWaveRequestPending] = useState(false);

    return (
        <button
            className={styles.button}
            disabled={isWaveRequestPending}
            onClick={() => {
                setIsWaveRequestPending(true);
                fetch(
                    immediateData
                        ? "http://localhost:8080/startImmediateWave"
                        : "http://localhost:8080/startWave",
                    {
                        method: "POST",
                        headers: {
                            Accept: "application/json",
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify(
                            immediateData
                                ? immediateData
                                : stepData
                        ),
                    }
                )
                    .then(() => {
                        waveSetter(true);
                    })
                    .catch((err) =>
                        console.error("can't reach server to post wave.")
                    )
                    .finally(() => {
                        setIsWaveRequestPending(false);
                    });
            }}
        >
            Start Wave <FaPlay />
        </button>
    );
}
