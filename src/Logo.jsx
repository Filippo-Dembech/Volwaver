import logo from './volwave-icon.ico';
import styles from './Logo.module.css';

export default function Logo() {
    return (
        <div className={styles.logo}>
            <img
                src={logo}
                alt=""
            />
            <span>VOLWAVE</span>
        </div>
    );
}
