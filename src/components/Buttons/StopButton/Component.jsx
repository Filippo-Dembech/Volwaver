import styles from "../style.module.css";
import { FaStop } from "react-icons/fa";

export default function StopButton({ waveSetter }) {
    return (
        <button
            className={styles.button}
            onClick={() => {
                fetch("http://localhost:8080/stopWave", {
                    method: "POST",
                })
                    .catch((err) =>
                        console.error("can't reach server to delete wave.")
                    )
                    .finally(() => {
                        waveSetter(false);
                    });
            }}
        >
            Stop Wave <FaStop />
        </button>
    );
}
