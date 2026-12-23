import React, {useState} from "react"
import {changeServices} from "../api/changeServisec.js"
import styles from "../styles/ChangeButton.module.css"
import { Pencil } from 'lucide-react';
const ChangeButton = (props) =>{
    const [hide, setHide] = useState(true)
    const [value, setValue] = useState("")
    const [digits, setDigits] = useState(['1', '2', '3', '4', '5', '6', '7', '8', '9',])
    const change= async () => {
        try {
            await changeServices.changeKolvo(props.route+props.index+"/", { kolvo: Number(value) }),

            setHide(!hide); // закрываем клавиатуру
            setValue("");  // очищаем инпут

            props.onUpdate();
        } catch (err) {
          console.error("Ошибка сохранения:", err);
        }
    };
    return(
        <div className={styles.container}>
            <div hidden={hide} className={styles.kbrd}>
            <div className={styles.topRow}>
                <input value={value} onChange= {(e)=>setValue(e.target.value)} className={styles.inpt}></input>
                <button hidden={hide} onClick={()=>change()}>{'ok'}</button>
            </div>
                <div className={styles.numbers}>
                    {digits.map((i) => {
                        return <button key={Number(i)}onClick={()=>{setValue(value+i)}}>{i}</button>}
                    )}
                    <button onClick={()=>{setValue(value.slice(0,-1))}}>{'<'}</button>
                    <button key={0}onClick={()=>{setValue(value+0)}}>{0}</button>

                </div>
            </div>
            <button onClick={()=>{setHide(!hide)}} className={styles.btn}><Pencil size={18} /></button>
        </div>
    )

}
export default ChangeButton 
