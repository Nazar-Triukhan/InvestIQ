import Container from '../../shared/ui/Container/Container'
import s from './RegisterPage.module.css'
import googleIcon from '../../assets/google.svg'
import { useAuthStore } from '../../features/auth/useAuthStore'
import { Navigate } from 'react-router'


function RegisterPage() {

    const uid = useAuthStore(state => state.uid)
    const register = useAuthStore(state => state.register)
    const login = useAuthStore(state => state.login)
    if(uid !== null) {
        return <Navigate to='/' replace/>
    }

    


    async function hendelSubmit (e) {
        e.preventDefault()
        const form = e.currentTarget;
        const formData = new FormData(e.currentTarget)

        const action = e.nativeEvent.submitter?.value;
        const email = formData.get('email')
        const password = formData.get('password')

        if(action === 'register') {
            await register(email, password)
        } else if(action === 'login') {
           await login(email, password)
        }
        
        form.reset()
    }   

    return (

    <section className={s.register}>
        <Container classContainer={s.registerContainer}>
            <div className={s.titleBox}>
            <h1 className={s.title}>InvestIQ</h1>
            <p className={s.subtitle}>Smart Finance</p>
                            <div className={s.back}></div>
            </div>
        <div className={s.registerBox}>
            <p className={s.textRegister}>Ви можете авторизуватися за допомогою акаунта Google</p>
            <button className={s.btnGoogle} type="button"><img src={googleIcon} alt="" /> Google</button>
            <p className={s.textRegister}>Або увійти за допомогою ел. пошти та праолю після реєстрації</p>
            <form action="" className={s.form} onSubmit={(e) => hendelSubmit(e)}>
                <label className={s.label} htmlFor="">Електронна пошта:</label>
                <input className={s.input} name="email" type="email" placeholder='your@email.com' />
                <label className={s.label} htmlFor="">Пароль:</label>
                <input className={s.input} name="password" type="password" placeholder='Введіть пароль' />
                <div className={s.boxBtn}>
                <button className={`${s.btnLogin} ${s.btn}`} type="submit" value="login">Увійти</button>
                <button className={`${s.btnRegister} ${s.btn}`} type="submit" value="register">реєстрація</button>
                </div>

            </form>
        </div>

        </Container>

    </section>

    )
}

export default RegisterPage