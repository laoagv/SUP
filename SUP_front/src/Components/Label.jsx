import React from "react"
import styles from "../styles/Label.module.css"
class Label extends React.Component {
    render() {
        return(
            <div className={styles.title}>{this.props.title}</div>
        )
    }
}
export default Label
