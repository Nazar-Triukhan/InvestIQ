import s from './Balance.module.css'
import { NavLink } from 'react-router'
import statics from '../../../../assets/statics.svg'
import { useBalance } from '../../useBalanceStore'
import { useAuthStore } from '../../../auth/useAuthStore'
import {  useEffect, useState } from 'react'


function Balance({calculation = true}) {
    const [balanceState, setBalanceState] = useState(null)
    const uid = useAuthStore(state => state.uid)
    const initialBalance = useBalance(state => state.initialBalance)
    const updateBalance = useBalance(state => state.updateBalance)
    const fetchBalance = useBalance(state => state.fetchBalance)
    
   async function hendelBalance  () {
        await updateBalance(uid, Number(balanceState))
    }

useEffect(() => {
    if (uid) {
        fetchBalance(uid)
    }
}, [uid, fetchBalance])


    return (
    <>
    <div className={`${s.wrapBox} ${calculation && s.wrapBoxOriginal}`}>
    <div className={s.boxBalance}>
        <h1 className={s.text}>Баланс:</h1>
        <input className={s.balance}  value={balanceState ?? initialBalance} onChange={e => setBalanceState(e.target.value)}/>
        <button className={s.btn} type="button" onClick={() => hendelBalance()}>ПІДТВЕРДИТИ</button>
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