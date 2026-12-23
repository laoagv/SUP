import React from "react"
import styles from "../styles/DateInput.module.css"


class DateInput extends React.Component {
    constructor(props){
        super(props)
        this.state = {
            inputValue: props.current_date
        }
    }
    inpBtnChange = (newDate) => {
        this.props.onDateChange(this.state.inputValue)
        this.setState({inputValue : newDate})
    }
    render(){
        return(
            <div className={styles.container}>
                <input type="date" value={this.props.current_date} onChange={(e)=> this.props.onDateChange(e.target.value)}/>
            </div>
        )
    }
}
export default DateInput 

