// import s from './Router.module.css'
import { Route, Routes } from "react-router"
import RegisterPage from "../../pages/RegisterPage/RegisterPage"
import MainPage from "../../pages/MainPage/MainPage"
import IncomePage from "../../pages/IncomePage/IncomePage"
import ExpensesPage from "../../pages/ExpensesPage/ExpensesPage"
import CalculationsPage from "../../pages/CalculationsPage/CalculationsPage"

function Router() {


    return (

    <Routes>
        <Route path="/register" element={<RegisterPage />}/>
        <Route path="/" element={<MainPage />}>
            <Route index element={<ExpensesPage />}/>
            <Route path="income" element={<IncomePage />}/>
        </Route >
        <Route path="calculations" element={<CalculationsPage />}/>
    </Routes>

    )
}

export default Router