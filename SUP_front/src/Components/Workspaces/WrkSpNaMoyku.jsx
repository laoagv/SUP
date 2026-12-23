import React from "react"
import {useEffect} from "react"
import Label from "../Label"
import InputMega from "../InputMega"
import TableMaker from "../TableMaker"
import NavButtons from "../NavButtons"
import {plataServices} from "../../api/plataServices"
import DateInput from "../DateInput"
import styles from "../../styles/Workspaces.module.css"



class WrkSpNaMoyku extends React.Component {
    today = new Date().toLocaleDateString('en-CA');
    constructor(props){
        super(props)
        this.state = {
            tableData: [],
            total_count:0,
            current_date:this.today,
        }
    };
    // 1. Создаем отдельный метод для загрузки и форматирования данных
    loadData = () => {
      plataServices.getAllNaPomoyku(this.state.current_date)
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
            return [item.id, formattedDate, item.dolbaeb, item.kolvo];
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
          await plataServices.createNaPomoyku({ kolvo: newKolVo, dolbaeb: localStorage.getItem('current_dolbaeb_name') });

        // Бэк успешно принял данные -> просто перекачиваем таблицу заново
        this.loadData();

      } catch (err) {
        console.error("Ошибка при отправке POST:", err);
      }
    }
    render() {
        return(
            <div className={styles.container}>
                <Label title="Взяты на мойку"/>
                <Label title={localStorage.getItem('current_dolbaeb_name')}/>
                <InputMega onAddRow={this.addRow} />
                <div className={styles.total_count}><div> Общее количество: {this.state.total_count}</div>
                <DateInput onDateChange={this.changeDate} current_date={this.state.current_date}/>
                    </div>
                <TableMaker onUpdate={this.loadData}route={"/napomoyku/"}columns={["Дата","Ответственный","Кол-во"]} tableData={this.state.tableData}/>
                <NavButtons />
            </div>
        )
    }
}
export default WrkSpNaMoyku
