// import s from './Router.module.css'
import { Route, Routes } from "react-router"
import RegisterPage from "../../pages/RegisterPage/RegisterPage"
import MainPage from "../../pages/MainPage/MainPage"
import IncomePage from "../../pages/IncomePage/IncomePage"
import ExpensesPage from "../../pages/ExpensesPage/ExpensesPage"
import CalculationsPage from "../../pages/CalculationsPage/CalculationsPage"
import PrivateRoute from "./PrivateRoute"
import RestrictedRoute from "./RestrictedRoute"

function Router() {


    return (

    <Routes>
        <Route element={<RestrictedRoute />}>
    <Route path="/register" element={<RegisterPage />} />
</Route>
        <Route element={<PrivateRoute />}>
 <Route path="/" element={<MainPage />}>
            <Route index element={<ExpensesPage />}/>
            <Route path="income" element={<IncomePage />}/>
        </Route >
        <Route path="calculations" element={<CalculationsPage />}/>
        </Route>
       
    </Routes>

    )
}

export default Router