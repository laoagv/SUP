import React from "react"
import {useEffect} from "react"
import Label from "../Label"
import ChooseButton from "../ChooseButton"
import {dolbaebServices} from "../../api/dolbaebServices"

class WrkChoose extends React.Component {
    constructor(props){
        super(props)
        this.state = {
            dolbaebs: []
        }
    };
    // 1. Создаем отдельный метод для загрузки и форматирования данных
    loadData = () => {
      dolbaebServices.getAllDolbaeb()
        .then((data) => {
            this.setState({dolbaebs: data})
        })
        .catch((err) => console.error(err));
    }

    // 2. Вызываем его при старте компонента
    componentDidMount() {
      this.loadData();
    }

    // 3. Вызываем его сразу после успешного POST-запроса
    render() {
        return(
            <div>
                <Label title="Выбор сотрудника"/>
                {this.state.dolbaebs && this.state.dolbaebs.map((item) =>{
                return <ChooseButton key={item.id} dolbaeb = {item} />
                })
                }
            </div>
        )
    }
}
export default WrkChoose
