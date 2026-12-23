import React from "react"
import {Link} from "react-router-dom"
import styles from "../styles/ChooseButton.module.css"

const ChooseButton = (props) => {

    return(
        <Link to="/napomoyku">
            <button
                onClick={() => {
                    localStorage.setItem('current_dolbaeb_name', props.dolbaeb.name);
                    localStorage.setItem('current_dolbaeb_id', props.dolbaeb.id);
                }}
            className={styles.btn}>{props.dolbaeb.name}</button>
        </Link>
    )
}
export default ChooseButton
