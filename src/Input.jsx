import styles from "./Input.module.css";

export default function Input({ label, setter, stretched }) {

    return (
            <input style={stretched ? { gridColumn: "1 / -1" } : {}} className={styles.input}
                onChange={(e) => setter(Number(e.target.value))}
                type="number"
                placeholder={label}
            />
    );
}
