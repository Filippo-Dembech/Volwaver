import styles from "./style.module.css";

export default function Checkbox({ label, checkedIf, toggler }) {
    return (
        <div className={styles.checkbox}>
            <label htmlFor={label}>{label}</label>
            <input
                checked={checkedIf}
                onChange={() => toggler((curr) => !curr)}
                type="checkbox"
                id={label}
            />
        </div>
    );
}
