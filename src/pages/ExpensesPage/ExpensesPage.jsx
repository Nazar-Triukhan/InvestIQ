import s from './ExpensesPage.module.css'
import Select from "react-select"
import calendar from '../../assets/calendar.svg'

function ExpensesPage() {

const options = [
  { value: "transport", label: "Транспорт" },
  { value: "products", label: "Продукти" },
  { value: "health", label: "Здоров’я" },
  { value: "alcohol", label: "Алкоголь" },
  { value: "entertainment", label: "Розваги" },
  { value: "household", label: "Все для дому" },
  { value: "tehnic", label: "Техніка" },
  { value: "utilities", label: "Комуналка, зв’язок" },
  { value: "sport-hobby", label: "Спорт, хобі" },
  { value: "education", label: "Навчання" },
  { value: "other", label: "Інше" },
]
    return (
    <>

    <section className={s.expenses}>
        <div className={s.dataExpenses}>
    <img src={calendar} alt="" />
    <p className={s.calendaryText}>21.11.2019</p>
    <form className={s.form}>
        <input type="" placeholder='Опис прибутку' className={s.subtextInput}/>
        <Select options={options} placeholder="Категорія товару" classNamePrefix="category" className={s.select} components={{ IndicatorSeparator: null }}/>
        <input type="text" className={s.sumInput} placeholder='0,00'/>

    </form>
            <button type="button" className={s.BtnInput}>ВВЕСТИ</button>
        <button type="button" className={s.BtnClear}>ОЧИСТИТИ</button>
        </div>

    </section>



    </>

    )
}

export default ExpensesPage