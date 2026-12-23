import React from "react"
import Label from "../Label"
import InputMega from "../InputMega"
import TableMakerKorobka from "../TableMakerKorobka"
import NavButtons from "../NavButtons"
import {korobkaServices} from "../../api/korobkaServices"
import styles from "../../styles/Workspaces.module.css"
import CreateBox from "../CreateBox"

class WrkSpNahuy extends React.Component {
    today = new Date().toLocaleDateString('en-CA')
    constructor(props){
        super(props)
        this.state = {
            tableData: [],
            total_count:0,
            current_date:this.today,
        }
    }

    // 1. Создаем отдельный метод для загрузки и форматирования данных
    
    formatDate = (date) => {
        return new Date(date).toLocaleString('ru-RU', {
              timeZone: 'Europe/Samara',
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            });
    }

    prepareData = (data) => {
        data.forEach(box => {
            box.created_at = this.formatDate(box.created_at)
            box.sloys.forEach(sloy => {
                sloy.plates.forEach(plate => {
                    plate.created_at = this.formatDate(plate.created_at)
                })
            })
        })
        return data;
    }
    
    loadData = () => {
      korobkaServices.getAllKorobka()
        .then((data) => {
          let formattedData = this.prepareData(data);
          this.setState({ tableData: formattedData });
          console.log(data)
        })
        .catch((err) => console.error(err));
    }

    // 2. Вызываем его при старте компонента
    componentDidMount() {
      this.loadData();
    }

    changeDate = (newDate) => {
        this.setState({current_date: newDate}, ()=> {this.loadData()})
    }

    // 3. Вызываем его сразу после успешного POST-запроса
    addRow = async (newKolVo) => {
      try {
          if (newKolVo == ""){newKolVo=null}
        // Шлем POST запрос на бэк. Передавай те поля, которые ждет Django (например, kolvo или quantity)
          await korobkaServices.sendPlates({ kolvo: newKolVo, dolbaeb: localStorage.getItem('current_dolbaeb_name') }, this.state.tableData[0].id);

        // Бэк успешно принял данные -> просто перекачиваем таблицу заново
        this.loadData();

      } catch (err) {
        console.error("Ошибка при отправке POST:", err);
      }
    }
     createBox= async (boxCapacity, sloyCapacity, boxId) => {
      try {
          await korobkaServices.createKorobka({ 
              korobka_id: boxId,
              box_capacity: boxCapacity, 
              sloy_capacity: sloyCapacity,
              dolbaeb: localStorage.getItem('current_dolbaeb_name') 
          });

        // Бэк успешно принял данные -> просто перекачиваем таблицу заново
        this.loadData();

      } catch (err) {
        console.error("Ошибка при отправке POST:", err);
      }
    }

    render() {
        return(
            <div className={styles.container}>
                <Label title="Коробки"/>
                <Label title={localStorage.getItem('current_dolbaeb_name')}/>
                <InputMega onAddRow={this.addRow} />
                <CreateBox onCreateBox={this.createBox}/>
                <div className={styles.total_count}>
                </div>
                <TableMakerKorobka onUpdate={this.loadData} route={'/suchka/'}columns={["№","Слой","Дата и время", "Ответственный","Кол-во", "Всего"]} tableData={this.state.tableData}/>
                <NavButtons />
            </div>
        )
    }
}
export default WrkSpNahuy
