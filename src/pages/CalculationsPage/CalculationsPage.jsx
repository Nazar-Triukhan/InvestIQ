import s from "./CalculationsPage.module.css";
import { useState } from "react";
import { Link } from "react-router";
import Container from "../../shared/ui/Container/Container";
import Balance from "../../features/balance/ui/Balance/Balance";
import sprite from "../../assets/sprite.svg";
import arrow from '../../assets/arow.svg'
import bigArrow from '../../assets/bigArrow.svg'
import { mockStatistics } from "../../api/api";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, LabelList , ResponsiveContainer} from "recharts";

const MAX_BAR_WIDTH = 38;
const BAR_GAP = 25;
const MAX_BAR_HEIGHT = 440;
const AMOUNT_LABEL_SPACE = 24;
const CHART_MARGIN = { top: AMOUNT_LABEL_SPACE, right: 5, bottom: 5, left: 5 };

function CalculationsPage() {
  const [period, setPeriod] = useState(new Date());
  const [chartSize, setChartSize] = useState({ width: 0, height: 0 });

  const changeMonth = (value) => {
    setPeriod(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + value, 1),
    );
  };

  const [type, setType] = useState(false); // витрати false доходи true
  const [categories, setCategories] = useState("products");

  // const nameCategories = type ? "income" : "expense";

  function changeType() {
    setType((prev) => !prev);
    setCategories(type ? "products" : "salary");
  }

  const data = mockStatistics[type ? "income" : "expense"];

  function changeIcon(e) {
    setCategories(e.currentTarget.dataset.category);
  }

  const dataClick = data.find((item) => item.value === categories);







  // Center the category bands through axis padding; keep the grid full-width.
  const plotWidth = Math.max(0, chartSize.width - CHART_MARGIN.left - CHART_MARGIN.right);
  const categoryWidth = Math.min(
    MAX_BAR_WIDTH + BAR_GAP,
    plotWidth / Math.max(1, dataClick.items.length),
  );
  const categoryPadding = Math.max(0, (plotWidth - categoryWidth * dataClick.items.length) / 2);
  const plotHeight = Math.max(0, chartSize.height - CHART_MARGIN.top - CHART_MARGIN.bottom);
  const maxAmount = Math.max(0, ...dataClick.items.map((item) => item.amount));
  // Reserve label space separately; cap bar height without shortening the grid.
  const yAxisMax = (maxAmount || 1) * Math.max(1, plotHeight / MAX_BAR_HEIGHT);

  console.log(dataClick);

  return (
    <>
      <section className={s.calculation}>
        <Container>
          <div className={s.boxBalance}>
            <div className={s.boxBack}>
            <img src={bigArrow} alt="" className={s.bigIcon}/>
            <Link to="/" className={s.back}>повернутися назад</Link>
            </div>

            <Balance calculation={false} className={s.bal} />
            <div className={s.boxCalendar}>
                  <p className={s.textCalendar}>Поточний період</p>
                <div className={s.boxCalendarArrow}>
            <button className={s.btnArrow} type="button" onClick={() => changeMonth(-1)}>
                <img src={arrow} alt="" />
              </button>

              <p className={s.titleCalendar}>
                 <span>{period.toLocaleString("uk-UA", { month: "long" })}</span>
  <span>{period.getFullYear()}</span>
              </p>

              <button className={s.btnArrow}  type="button" onClick={() => changeMonth(1)}>
                <img src={arrow} alt="" />
              </button>
                </div>
            
              
            </div>
          </div>

          <div className={s.many}>
            <p className={s.manyTitle}>Витрати: <span className={`${s.manyExpense}  ${s.manyText}`}>-18000 грн</span></p>
            <p className={s.manyTitle}>Доходи: <spa className={`${s.manyIncome} ${s.manyText}`}>+ 45000 грн</spa></p>
          </div>

          <div className={s.boxCategories}>
            <div className={s.boxArrow}>
        <button className={s.btnArrowType} type="button" onClick={() => changeType()}>
                <img src={arrow} alt="" />
            </button>
            <p className={s.arrowText}>{type ? "Доходи" : "Витрати"}</p>
            <button className={s.btnArrowType} type="button" onClick={() => changeType()}>
                <img src={arrow} alt="" />
            </button>
            </div>
           

            <ul className={s.listIcon}>
              {data.map((item) => {
                const total = item.items.reduce((acc, el) => {
                  return acc + el.amount;
                }, 0);
                return (
                  <li
                    key={total + item.icon}
                    onClick={(e) => changeIcon(e)}
                    data-category={item.value}
                    className={s.itemIcon}
                  >
                    <p className={s.total}>{total}</p>
                    <div className={`${s.iconBackBox} ${item.value === categories && s.active}`}>
 <svg className={s.icon }>
                      <use href={`${sprite}#${item.icon}`}></use>
                    </svg>
                    <div className={s.backIcon}></div>
                    </div>
                   
                    <p className={s.label}>{item.label}</p>
                  </li>
                );
              })}
            </ul>
          </div>

<div className={s.chart}>
      <ResponsiveContainer width="100%" height="100%" onResize={(width, height) => setChartSize({ width, height })}>
  <BarChart data={dataClick.items} margin={CHART_MARGIN}>
    <XAxis dataKey="description"  padding={{ left: categoryPadding, right: categoryPadding }} />
    <YAxis hide tickCount={9} domain={[0, yAxisMax]} niceTicks="none" />
    <CartesianGrid vertical={false} stroke="#F1F1F1" />
    <Bar dataKey="amount" maxBarSize={MAX_BAR_WIDTH} barSize={categoryWidth * MAX_BAR_WIDTH / (MAX_BAR_WIDTH + BAR_GAP)} radius={[10, 10, 0, 0]}fill="#FF751D" >
         <LabelList dataKey="amount" position="top" />
    </Bar>
  </BarChart>
    </ResponsiveContainer>
</div>
        </Container>
      </section>
    </>
  );
}

export default CalculationsPage;
