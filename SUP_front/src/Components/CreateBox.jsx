import React from "react"
import styles from "../styles/CreateBox.module.css"

class CreateBox extends React.Component {
    constructor(props){
        super(props)
        this.state = {
            inputValue: 0,
            sloyCapacity: 0,
            boxId: 0,
            hide: true
        }
    }
    inpBtnClick = () => {
        this.props.onCreateBox(this.state.inputValue, this.state.sloyCapacity, this.state.boxId)
        this.setState({inputValue : 0, sloyCapacity: 0, boxId:0, hide:true})
    }
    hideBtnClick = () => {
        this.setState({hide: !this.state.hide})
    }
    render(){
        return(
            <div className={styles.container}>
                
                <div hidden={this.state.hide} onClick={this.hideBtnClick} className={styles.createbox}>
                <div  className={styles.createform} onClick={(e) => e.stopPropagation()} >
                    <div className={styles.inptContainer}>
                <label>Номер коробки</label>
                <input className={styles.inpt} onChange= {(e) => this.setState({boxId: e.target.value })} value={this.state.boxId} inputMode="numeric"/>
                        </div>
                    <div className={styles.inptContainer}>
                <label>Слоев в коробке</label>
                <input className={styles.inpt} onChange= {(e) => this.setState({inputValue : e.target.value })} value={this.state.inputValue} inputMode="numeric"/>
                        </div>
                    <div className={styles.inptContainer}>
                <label>Плат на слое</label>
                <input className={styles.inpt} onChange= {(e) => this.setState({sloyCapacity: e.target.value })} value={this.state.sloyCapacity} inputMode="numeric"/>
                        </div>
                <button onClick={this.inpBtnClick} className={styles.btn}>
                    Создать
                </button>
                    </div>
                </div>
                <button className={styles.btn} onClick={this.hideBtnClick}>
                    Создать Коробку
                </button>

            </div>
        )
    }
}
export default CreateBox

