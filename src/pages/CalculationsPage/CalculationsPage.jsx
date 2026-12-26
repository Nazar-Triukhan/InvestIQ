// import s from './CalculationsPage.module.css'

import { Link } from "react-router"
import Container from "../../shared/ui/Container/Container"
function CalculationsPage() {


    return (

    <>
    <Container >
    <Link to="/">повернутися назад</Link>
        <h3>РОзрахунки</h3>
        <ul>
            <li>+200</li>
            <li>-100</li>
            <li>0</li>
            <li>3</li>
        </ul>
    </Container>

    </>

    )
}

export default CalculationsPage