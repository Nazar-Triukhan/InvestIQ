export const mockStatistics = {
  period: "2026-12",

  expense: [
    {
      value: "products",
      label: "Продукти",
      icon: "expense-products",
      items: [
        { description: "Свинина", amount: 5000 },
        { description: "Яловичина", amount: 4500 },
        { description: "Курятина", amount: 3200 },
        { description: "Риба", amount: 2100 },
        { description: "Паніні", amount: 1800 },
        { description: "Кава", amount: 1700 },
        { description: "Спагеті", amount: 1500 },
        { description: "Шоколад", amount: 800 },
        { description: "Маслини", amount: 500 },
        { description: "Зелень", amount: 300 },
      ],
    },
    {
      value: "transport",
      label: "Транспорт",
      icon: "expense-transport",
      items: [
        { description: "Бензин", amount: 2500 },
        { description: "Таксі", amount: 800 },
        { description: "Автобус", amount: 300 },
      ],
    },
    
    {
      value: "health",
      label: "Здоров’я",
      icon: "expense-health",
      items: [
        { description: "Ліки", amount: 1200 },
        { description: "Стоматолог", amount: 2500 },
      ],
    },
    {
      value: "alcohol",
      label: "Алкоголь",
      icon: "expense-alcohol",
      items: [
        { description: "Покупки", amount: 400 },
      ],
    },
    {
      value: "entertainment",
      label: "Розваги",
      icon: "expense-entertainment",
      items: [
        { description: "Кіно", amount: 350 },
        { description: "Ігри", amount: 1200 },
        { description: "Боулінг", amount: 600 },
      ],
    },
    {
      value: "household",
      label: "Все для дому",
      icon: "expense-household",
      items: [
        { description: "Посуд", amount: 800 },
        { description: "Побутова хімія", amount: 450 },
      ],
    },
    {
      value: "tehnic",
      label: "Техніка",
      icon: "expense-tehnic",
      items: [
        { description: "Навушники", amount: 2200 },
        { description: "Клавіатура", amount: 1800 },
      ],
    },
    {
      value: "utilities",
      label: "Комуналка, зв’язок",
      icon: "expense-utilities",
      items: [
        { description: "Інтернет", amount: 300 },
        { description: "Електроенергія", amount: 850 },
        { description: "Вода", amount: 400 },
      ],
    },
    {
      value: "sport-hobby",
      label: "Спорт, хобі",
      icon: "expense-sport-hobby",
      items: [
        { description: "Спортзал", amount: 900 },
        { description: "Спортивний одяг", amount: 1800 },
      ],
    },
    {
      value: "education",
      label: "Навчання",
      icon: "expense-education",
      items: [
        { description: "Курси React", amount: 3500 },
        { description: "Англійська", amount: 2200 },
        { description: "Книги", amount: 500 },
      ],
    },
    {
      value: "other",
      label: "Інше",
      icon: "expense-other",
      items: [
        { description: "Інші покупки", amount: 750 },
      ],
    },
  ],

  income: [
    {
      value: "salary",
      label: "Зарплата",
      icon: "income-salary",
      items: [
        { description: "Основна робота", amount: 25000 },
        { description: "Додаткова робота", amount: 8000 },
        { description: "Аванс за грудень", amount: 7000 },
      ],
    },
    {
      value: "bonus",
      label: "Премія",
      icon: "income-bonus",
      items: [
        { description: "Місячна премія", amount: 3000 },
      ],
    },
    {
      value: "freelance",
      label: "Фриланс",
      icon: "income-freelance",
      items: [
        { description: "Розробка сайту", amount: 8000 },
        { description: "Верстка лендингу", amount: 4500 },
        { description: "Виправлення багів", amount: 2000 },
      ],
    },
    {
      value: "business",
      label: "Бізнес",
      icon: "income-business",
      items: [
        { description: "Дохід від реклами", amount: 4500 },
        { description: "Продаж послуг", amount: 3000 },
      ],
    },
    {
      value: "investments",
      label: "Інвестиції депозити",
      icon: "income-investments",
      items: [
        { description: "Дивіденди", amount: 1200 },
        { description: "Відсотки", amount: 850 },
      ],
    },
    {
      value: "rent",
      label: "Оренда майна",
      icon: "income-rent",
      items: [
        { description: "Оренда квартири", amount: 7000 },
      ],
    },
    {
      value: "sale",
      label: "Продаж речей",
      icon: "income-sale",
      items: [
        { description: "Продаж ноутбука", amount: 12000 },
      ],
    },
    {
        
      value: "gift",
      label: "Подарунки",
      icon: "income-gift",
      items: [
        { description: "Подарунок", amount: 2000 },
      ],
    },
    {
      value: "cashback",
      label: "Кешбек",
      icon: "income-cashback",
      items: [
        { description: "Банківський кешбек", amount: 350 },
      ],
    },
    {
      value: "scholarship",
      label: "Стипендія",
      icon: "income-scholarship",
      items: [
        { description: "Академічна стипендія", amount: 1500 },
      ],
    },
    {
      value: "debt-return",
      label: "Повернення боргу",
      icon: "income-debt-return",
      items: [
        { description: "Повернення боргу", amount: 1000 },
      ],
    },
    {
      value: "other",
      label: "Інше",
      icon: "income-other",
      items: [
        { description: "Додатковий дохід", amount: 500 },
      ],
    },
  ],
}



import { doc, setDoc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";

export const createUserDocument = async (uid, email) => {
    const userRef = doc(db, 'users', uid)
    const userSnap = await getDoc(userRef)

    if(!userSnap.exists()) {
      await setDoc(userRef, {
      email: email, 
      initialBalance: 0, 
    })
    }
    

}

export const getUserBalance = async (uid) => {
  const userRef = doc(db, 'users', uid)
  const userSnap = await getDoc(userRef)
  
  if(userSnap.exists()) {
    return userSnap.data().initialBalance
  } else {
    return 0
  }
}

export const updateUserBalance = async (uid, balance) => {
  const userRef = doc(db, 'users', uid)
  const userSnap = await getDoc(userRef)

  if(userSnap.exists()) {
    await updateDoc(userRef, {initialBalance: balance})
  }
}