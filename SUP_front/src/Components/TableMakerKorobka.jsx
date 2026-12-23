import React, {useState} from "react"
import ChangeButton from "./ChangeButton.jsx"
import styles from "../styles/TableMaker.module.css"
const TableMakerKorobka = (props) =>{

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
              {props.tableData.map((line, index) =>
                line.sloys.map((sloy, inpex) =>
                  sloy.plates.map((plate, inshpex) => (
                    <tr key={`${line.id}-${inpex}-${inshpex}`} className={styles.tableR}>
                      {inpex === 0 && inshpex === 0 && (
                        <td rowSpan={line.total_plates_operations} className={styles.tableD}>{line.korobka_id}</td>
                      )}
                      {inshpex === 0 && (
                        <td rowSpan={sloy.plates.length} className={styles.tableD}>{sloy.sloy_id+ 1}</td>
                      )}
                      <td className={styles.tableD}>{plate.created_at}</td>
                      <td className={styles.tableD}>{plate.dolbaeb}</td>
                      <td className={styles.tableD}>{plate.kolvo}</td>
                      {inpex === 0 && inshpex === 0 && (
                        <td rowSpan={line.total_plates_operations} className={styles.tableD}>{line.total_plates}</td>
                      )} 
                    </tr>
                  ))
                )
              )}
            </tbody>
        </table>
            </div>
    )
}
export default TableMakerKorobka
