// import s from './Header.module.css'
import Container from "../../../shared/ui/Container/Container"
import s from './Header.module.css'
import logo from '../../../assets/logo.svg'

function Header() {

    return (
    <>
    <header className={s.header}>
        <Container classContainer={s.headerContainer}>
            <img className={s.headerLogo} src={logo} alt="" />
            <div className={s.headerBox}>
              <div className={s.headerAvatar}>U</div>
              <p className={s.headerName}>User</p>
              <button type="button" className={s.headerBtn}>вийти</button>
            </div>
        </Container>
    </header>


    </>


    )
}

export default Header