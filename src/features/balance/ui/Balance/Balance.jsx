import s from './Balance.module.css'
import { NavLink } from 'react-router'
import statics from '../../../../assets/statics.svg'

function Balance({calculation = true}) {


    return (
    <>
    <div className={`${s.wrapBox} ${calculation && s.wrapBoxOriginal}`}>
    <div className={s.boxBalance}>
        <h1 className={s.text}>Баланс:</h1>
        <p className={s.balance}>00.00 ГРН</p>
        <button className={s.btn} type="button">ПІДТВЕРДИТИ</button>
    </div>
    {
        calculation && (
            <>
            <div className={s.boxCross}>
            <NavLink to="/calculations" className={s.link}>Перейти до розрахунків</NavLink>
           <img className={s.img} src={statics} alt="" />
            </div>

            </>
        ) 
    }
       
    </div>
    </>


    )
}

export default Balance