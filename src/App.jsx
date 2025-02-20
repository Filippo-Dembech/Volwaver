import { useState } from "react";
import styles from "./App.module.css";
import Input from "./components/Input/Component";
import Logo from "./components/Logo/Component";
import { FaPlay } from "react-icons/fa";
import { FaStop } from "react-icons/fa";
import BackgroundWave from "./components/BackgoundWave/BackgroundWave";
import StartButton from "./components/StartButton/Component";

function App() {
    const [min, setMin] = useState(0);
    const [max, setMax] = useState(30);
    const [stepTime, setStepTime] = useState(1);
    const [step, setStep] = useState(5);
    const [isWaving, setIsWaving] = useState(false);
    const [isWaveRequestPending, setIsWaveRequestPending] = useState(false);
    const [isImmediate, setIsImmediate] = useState(false);
    const [interval, setInterval] = useState(1);

    return (
        <div className={styles.app}>
            <Logo />
            <BackgroundWave isWaving={isWaving} />
            <div className={styles.form}>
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
                    {isImmediate ? (
                        <Input
                            label="interval (sec)"
                            setter={setInterval}
                            stretched
                        />
                    ) : (
                        <>
                            <Input
                                label="stepTime (sec)"
                                setter={setStepTime}
                            />
                            <Input
                                label="step"
                                setter={setStep}
                            />
                        </>
                    )}
                </div>

                <div className={styles.triggers}>
                    <div className={styles.immediate}>
                        <label htmlFor="immediate">Immediate</label>
                        <input
                            checked={isImmediate}
                            onChange={() => setIsImmediate((curr) => !curr)}
                            type="checkbox"
                            id="immediate"
                        />
                    </div>
                    {isWaving ? (
                        <button
                            onClick={() => {
                                fetch("http://localhost:8080/stopWave", {
                                    method: "POST",
                                })
                                    .catch((err) =>
                                        console.error(
                                            "can't reach server to delete wave."
                                        )
                                    )
                                    .finally(() => {
                                        setIsWaving(false);
                                    });
                            }}
                        >
                            Stop Wave <FaStop />
                        </button>
                    ) : (
                        isImmediate
                            ? <StartButton immediateData={{ min, max, interval }} waveSetter={setIsWaving}/>
                            : <StartButton stepData={{ min, max, stepTime, step }} waveSetter={setIsWaving}/>
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;
