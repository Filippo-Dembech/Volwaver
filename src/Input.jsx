import styles from "./Input.module.css";

export default function Input({ label, setter }) {
    return (
            <input className={styles.input}
                onChange={(e) => setter(Number(e.target.value))}
                type="number"
                placeholder={label}
            />
    );
}
