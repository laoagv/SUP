import React from "react"
import styles from "../styles/InputMega.module.css"

class InputMega extends React.Component {
    constructor(props){
        super(props)
        this.state = {
            inputValue: []
        }
    }
    inpBtnClick = () => {
        this.props.onAddRow(this.state.inputValue)
        this.setState({inputValue : ""})
    }
    render(){
        return(
            <div className={styles.container}>
                <input  className={styles.inpt} onChange= {(e) => this.setState({inputValue : e.target.value })} value={this.state.inputValue} inputMode="numeric"/>
                <button onClick={this.inpBtnClick} className={styles.btn}>
                    Ok
                </button>
            </div>
        )
    }
}
export default InputMega

