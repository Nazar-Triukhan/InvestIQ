// import s from "./ExpensesPage.module.css";
// import Select from "react-select";
// import calendar from "../../assets/calendar.svg";
// import deleteBtn from '../../assets/delete.svg';
import Transactions from "../../features/transactions/ui/Transactions/Transactions";

function ExpensesPage() {
//   const options = [
//     { value: "transport", label: "Транспорт" },
//     { value: "products", label: "Продукти" },
//     { value: "health", label: "Здоров’я" },
//     { value: "alcohol", label: "Алкоголь" },
//     { value: "entertainment", label: "Розваги" },
//     { value: "household", label: "Все для дому" },
//     { value: "tehnic", label: "Техніка" },
//     { value: "utilities", label: "Комуналка, зв’язок" },
//     { value: "sport-hobby", label: "Спорт, хобі" },
//     { value: "education", label: "Навчання" },
//     { value: "other", label: "Інше" },
//   ];
  return (
    <Transactions type="expenses" />
  );
}

export default ExpensesPage;
