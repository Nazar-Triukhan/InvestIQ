import s from './MainPage.module.css'
import { NavLink, Outlet } from "react-router";
import Container from "../../shared/ui/Container/Container";
import Balance from "../../features/balance/ui/Balance/Balance";

function MainPage() {
  return (
    <>
    <main className={s.main}>
      <Container >
      <Balance />
      <div className={s.boxLink}>
      <NavLink to="/" end className={({isActive}) => (isActive? `${s.expenses} ${s.active}`: s.expenses)}>ВИТРАТИ</NavLink>
      <NavLink to="/income" className={({isActive}) => (isActive? `${s.income} ${s.active}`: s.income)}>ДОХОДИ</NavLink>
      </div>
      <Outlet />
      </Container>
    </main>


    </>
  );
}

export default MainPage;
