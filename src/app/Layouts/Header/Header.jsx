// import s from './Header.module.css'
import Container from "../../../shared/ui/Container/Container"
import s from './Header.module.css'
import logo from '../../../assets/logo.svg'
import { useAuthStore } from "../../../features/auth/useAuthStore";


function Header() {

    const logout = useAuthStore(state => state.logout)
    const email = useAuthStore(state => state.email)
    const uid = useAuthStore(state => state.uid)
    const oneName = email[0]
    const fullname = email.split('@')[0]



    const handleLogout = async () => {
    await logout();
};

    return (
    <>
    <header className={s.header}>
        <Container classContainer={s.headerContainer}>
            <img className={s.headerLogo} src={logo} alt="" />
            <div className={`${s.headerBox} ${uid ? '': s.headerNone }`}>
              <div className={s.headerAvatar}>{oneName}</div>
              <p className={s.headerName}>{fullname}</p>
              <button type="button" className={s.headerBtn} onClick={handleLogout}>вийти</button>
            </div>
        </Container>
    </header>


    </>


    )
}

export default Header