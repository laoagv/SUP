import React from "react"
import Label from "../Label"
import InputMega from "../InputMega"
import TableMaker from "../TableMaker"
import NavButtons from "../NavButtons"
import {pomoykaServices} from "../../api/pomoykaServices"
import DateInput from "../DateInput"
import styles from "../../styles/Workspaces.module.css"
class WrkSpMoyka extends React.Component {
    today = new Date().toLocaleDateString('en-CA');
    constructor(props){
        super(props)
        this.state = {
            tableData: [],
            vannie: [],
            current_date:this.today,
            total_count: 0,
        }
    }


    // 1. Создаем отдельный метод для загрузки и форматирования данных
    loadData = () => {
      pomoykaServices.getAllPomoyka(this.state.current_date)
        .then((data) => {
          const formattedData = data.results.map(item => {
            const formattedDate = new Date(item.created_at).toLocaleString('ru-RU', {
              timeZone:"Europe/Samara",
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            });
            return [item.id, formattedDate, item.dolbaeb, item.vannaya1, item.vannaya2, item.vannaya3, item.vannaya4, item.kolvo];
          });
          this.setState({total_count:data.total_sum})
          this.setState({ tableData: formattedData });
        })
        .catch((err) => console.error(err));
    }

    // 2. Вызываем его при старте компонента
    componentDidMount() {
      this.loadData();
    }

    changeDate = (newDate) => {
        this.setState({current_date: newDate}, () => {this.loadData()})

    }

    // 3. Вызываем его сразу после успешного POST-запроса
    addRow = async (newKolVo) => {
        
      try {
          if (newKolVo == ""){newKolVo=null}
        // Шлем POST запрос на бэк. Передавай те поля, которые ждет Django (например, kolvo или quantity)
          await pomoykaServices.createPomoyka({ kolvo: newKolVo, dolbaeb: localStorage.getItem('current_dolbaeb_name') });

        // Бэк успешно принял данные -> просто перекачиваем таблицу заново
        this.loadData();

      } catch (err) {
        console.error("Ошибка при отправке POST:", err);
      }
    }


    render() {
        return(
            <div className={styles.container}>
                <Label title="Мойка"/>
                <Label title={localStorage.getItem('current_dolbaeb_name')}/>
                <InputMega onAddRow={this.addRow} />
                <div className={styles.total_count}><div>Общее кол-во: {this.state.total_count}</div>
                <DateInput onDateChange={this.changeDate} current_date={this.state.current_date}/>
                </div>

                <TableMaker onUpdate = {this.loadData} route={"/pomoyka/"}columns={[ "Дата","Ответственный","1-я", "2-я", "3-я","4-я","Кол-во"]} tableData={this.state.tableData}/>
                <NavButtons />
            </div>
        )
    }
}
export default WrkSpMoyka

