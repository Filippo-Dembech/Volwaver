import logo from './volwave-icon.ico';
import styles from './style.module.css';

export default function Logo() {
    return (
        <div className={styles.logo}>
            <img
                src={logo}
                alt=""
            />
            <span>VOLWAVER</span>
        </div>
    );
}
