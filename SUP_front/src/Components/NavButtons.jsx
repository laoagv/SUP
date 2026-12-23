import {Link} from "react-router-dom"
import styles from "../styles/NavButtons.module.css"
const NavButtons = (props) => {
    

    return(
        <div className={styles.container}>
            <Link to="/napomoyku" className={styles.lnk}>
                <button className={styles.btn} >Взять</button>
            </Link>
            <Link to="/pomoyka" className={styles.lnk}>
                <button className={styles.btn} >Мойка</button>
            </Link>
            <Link to="/suchka" className={styles.lnk}>
                <button className={styles.btn} >Сушка</button>
            </Link>
            <Link to="/korobka" className={styles.lnk}>
                <button className={styles.btn} >Коробки</button>
            </Link>
            <Link to="/" className={styles.lnk}>
                <button className={styles.btn} >Выйти</button>
            </Link>
        </div> 
    )
}
export default NavButtons
