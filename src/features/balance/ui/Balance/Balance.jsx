import s from './Balance.module.css'
import { NavLink } from 'react-router'
import statics from '../../../../assets/statics.svg'

function Balance() {


    return (
    <>
    <div className={s.wrapBox}>
    <div className={s.boxBalance}>
        <h1 className={s.text}>Баланс:</h1>
        <p className={s.balance}>00.00 ГРН</p>
        <button className={s.btn} type="button">ПІДТВЕРДИТИ</button>
    </div>
        <NavLink to="/calculations" className={s.link}>Перейти до розрахунків</NavLink>
        <img className={s.img} src={statics} alt="" />
    </div>
    </>


    )
}

export default Balance