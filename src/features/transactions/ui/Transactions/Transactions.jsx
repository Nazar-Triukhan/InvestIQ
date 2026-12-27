import s from './Transactions.module.css'
import Select from "react-select";
import calendar from "../../../../assets/calendar.svg";
import deleteBtn from '../../../../assets/delete.svg';

function Transactions({type}) {

    
    
 const categories = {
  expense: [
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
  ],
  income: [
    { value: "salary", label: "Зарплата" },
    { value: "advance", label: "Аванс" },
    { value: "bonus", label: "Премія" },
    { value: "freelance", label: "Фриланс" },
    { value: "business", label: "Бізнес" },
    { value: "investments", label: "Інвестиції" },
    { value: "deposit", label: "Відсотки по депозиту" },
    { value: "rent", label: "Оренда майна" },
    { value: "sale", label: "Продаж речей" },
    { value: "gift", label: "Подарунки" },
    { value: "cashback", label: "Кешбек" },
    { value: "scholarship", label: "Стипендія" },
    { value: "debt-return", label: "Повернення боргу" },
    { value: "other", label: "Інше" },
  ],
};
    return (

          <section className={s.expenses}>
        <div className={s.dataExpenses}>
          <img src={calendar} alt="" />
          <p className={s.calendaryText}>21.11.2019</p>
          <form className={s.form}>
            <input
              type=""
              placeholder={type === 'income'? 'Опис прибудку': 'Опис товару'}
              className={s.subtextInput}
            />
            <Select
              options={type === 'income'?categories.income: categories.expense}
              placeholder={type === 'income'? 'Категорія прибутку': 'Категорія товару'}
              classNamePrefix="category"
              className={s.select}
              components={{ IndicatorSeparator: null }}
            />
            <input type="text" className={s.sumInput} placeholder="0,00" />
          </form>
          <button type="button" className={s.BtnInput}>
            ВВЕСТИ
          </button>
          <button type="button" className={s.BtnClear}>
            ОЧИСТИТИ
          </button>
        </div>
        <div className={s.box}>
<div className={s.tableBox}>
        <div className={s.wrap}>
          <table className={s.table}>
            <thead>
              <tr className={s.tableHeader}>
                <th>Дата</th>
                <th>Опис</th>
                <th>Категорія</th>
                <th>Сума</th>
                <th aria-label="Дії"></th>
              </tr>
            </thead>
            <tbody className={s.tableBody}>
              <tr>
                <td>05.09.2019</td>
                <td>Метро</td>
                <td>Транспорт</td>
                <td className={type === 'income'? s.incomeMany : s.expensesMany}><span className={s.sign}>{type === 'income' ? '+' : '−'}</span> 30.00 грн.</td>
                <td>
                  <img src={deleteBtn} alt="" className={s.deleteIcon}/>
                </td>
              </tr>
              <tr>
                <td>05.09.2019</td>
                <td>Банани</td>
                <td>Продукти</td>
               <td className={type === 'income'? s.incomeMany : s.expensesMany}><span className={s.sign}>{type === 'income' ? '+' : '−'}</span> 30.00 грн.</td>
                <td>
                  <img src={deleteBtn} alt="" className={s.deleteIcon}/>
                </td>
              </tr>
              <tr>
                <td>05.09.2019</td>
                <td>Банани</td>
                <td>Продукти</td>
                <td className={type === 'income'? s.incomeMany : s.expensesMany}><span className={s.sign}>{type === 'income' ? '+' : '−'}</span> 30.00 грн.</td>
                <td>
                  <img src={deleteBtn} alt="" className={s.deleteIcon}/>
                </td>
              </tr>
              <tr>
                <td>05.09.2019</td>
                <td>Банани</td>
                <td>Продукти</td>
                <td className={type === 'income'? s.incomeMany : s.expensesMany}><span className={s.sign}>{type === 'income' ? '+' : '−'}</span> 30.00 грн.</td>
                <td>
                  <img src={deleteBtn} alt="" className={s.deleteIcon}/>
                </td>
              </tr>
              <tr>
                <td>05.09.2019</td>
                <td>Банани</td>
                <td>Продукти</td>
               <td className={type === 'income'? s.incomeMany : s.expensesMany}><span className={s.sign}>{type === 'income' ? '+' : '−'}</span> 30.00 грн.</td>
                <td>
                  <img src={deleteBtn} alt="" className={s.deleteIcon}/>
                </td>
              </tr>
              <tr><td></td><td></td><td></td><td></td><td></td></tr>
              <tr><td></td><td></td><td></td><td></td><td></td></tr>
              <tr><td></td><td></td><td></td><td></td><td></td></tr>
            

            </tbody>
          </table>
        </div>
        </div>
        <div>
            <h3 className={s.title}>зведення</h3>
            <ul className={s.list}>
                <li className={s.item}>
                    <p>листопад</p>
                    <p>10 000.00</p>
                </li>
                <li className={s.item}>
                    <p>жовтень</p>
                    <p>300.00</p>
                </li>
                <li className={s.item}>
                    <p>вересень</p>
                    <p>100 000.00</p>
                </li>
                <li className={s.item}>
                    <p>серпень</p>
                    <p>1 000.00</p>
                </li>
                <li className={s.item}>
                    <p>серпень</p>
                    <p>1 000.00</p>
                </li>
                <li className={s.item}>
                    <p>серпень</p>
                    <p>1 000.00</p>
                </li>
            </ul>
        </div>
                </div>
      </section>

    )
}

export default Transactions