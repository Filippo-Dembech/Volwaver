import { useState } from "react";
import styles from "./App.module.css";
import Input from "./Input";
import Logo from "./Logo";

function App() {
    const [min, setMin] = useState(0);
    const [max, setMax] = useState(30);
    const [stepTime, setStepTime] = useState(1);
    const [step, setStep] = useState(5);
    const [isWaveRequestPending, setIsWaveRequestPending] = useState(false);
    
    const [ volume, setVolume ] = useState();

    return (
        <div className={styles.app}>
            <Logo />
            <h1 className={styles.header}>Volume Controller</h1>
            <div className={styles.inputs}>
                <Input
                    label="min"
                    setter={setMin}
                />
                <Input
                    label="max"
                    setter={setMax}
                />
                <Input
                    label="stepTime (sec)"
                    setter={setStepTime}
                />
                <Input
                    label="step"
                    setter={setStep}
                />
            </div>

            <div className={styles.buttons}>
                <button
                    disabled={isWaveRequestPending}
                    onClick={() => {
                        setIsWaveRequestPending(true);
                        console.log("post wave handler is running...");
                        fetch("http://localhost:8080/wave", {
                            method: "POST",
                            headers: {
                                Accept: "application/json",
                                "Content-Type": "application/json",
                            },
                            body: JSON.stringify({
                                max,
                                min,
                                stepTime,
                                step,
                            }),
                        })
                            .catch((err) =>
                                console.error(
                                    "can't reach server to post wave."
                                )
                            )
                            .finally(() => {
                                setIsWaveRequestPending(false);
                            });
                    }}
                >
                    Start Wave
                </button>
                <button
                    onClick={() => {
                        console.log("delete wave handler is running...");
                        fetch("http://localhost:8080/stopWave", {
                            method: "POST",
                        }).catch((err) =>
                            console.error("can't reach server to delete wave.")
                        );
                    }}
                >
                    Stop Wave
                </button>
            </div>
        </div>
    );
}

export default App;
