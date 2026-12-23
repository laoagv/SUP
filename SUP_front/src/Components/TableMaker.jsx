import React, {useState} from "react"
import ChangeButton from "./ChangeButton.jsx"
import styles from "../styles/TableMaker.module.css"
const TableMaker = (props) =>{

    return(
        <div className={styles.tableDiv}>
        <table className={styles.container}>
            <thead className={styles.tableHead}>
                <tr className={styles.tableR}>
                    {props.columns.map((column, index) =>{
                        return(
                            <th key={index} className={styles.tableH}>{column}</th>
                        )
                    })}
                </tr>
            </thead>
            <tbody className={styles.tableBody}>
                {props.tableData.map((line, index) =>{
                    return(
                        <tr key={line[0]} className={styles.tableR}>
                            {line.map((cell, inpex) =>{
                                if (inpex==0){return null}
                                return(<td key={inpex} className={styles.tableD}>{cell}</td>)
                            })}
                            <td className={styles.tableD}>
                                <ChangeButton onUpdate={props.onUpdate} route={props.route} index={line[0]}/>
                            </td>
                        </tr>
                    )

                })
                }
            </tbody>
        </table>
            </div>
    )
}
export default TableMaker
