import React, { useState } from "react";
import "./App.css";
import events from "./events.json";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showMonthSelect, setShowMonthSelect] = useState(false);
  const [showYearSelect, setShowYearSelect] = useState(false);

  const monthIndex = currentDate.getMonth();
  const year = currentDate.getFullYear();
  const month = MONTHS[monthIndex];

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const firstDay = new Date(year, monthIndex, 1).getDay();
  const totalDays = new Date(year, monthIndex + 1, 0).getDate();
  const today = new Date();

  const prevMonth = () =>
    setCurrentDate(new Date(year, monthIndex - 1, 1));

  const nextMonth = () =>
    setCurrentDate(new Date(year, monthIndex + 1, 1));

  const selectMonth = (index) => {
    setCurrentDate(new Date(year, index, 1));
    setShowMonthSelect(false);
  };

  const selectYear = (y) => {
    setCurrentDate(new Date(y, monthIndex, 1));
    setShowYearSelect(false);
  };

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button onClick={prevMonth}>◀</button>

        <div className="month-year">
          <span onClick={() => setShowMonthSelect(!showMonthSelect)}>
            {month}
          </span>
          <span onClick={() => setShowYearSelect(!showYearSelect)}>
            {year}
          </span>
        </div>

        <button onClick={nextMonth}>▶</button>
      </div>

      {/* Month Selector */}
      {showMonthSelect && (
        <div className="selector">
          {MONTHS.map((m, i) => (
            <div key={m} onClick={() => selectMonth(i)}>
              {m}
            </div>
          ))}
        </div>
      )}

      {/* Year Selector */}
      {showYearSelect && (
        <div className="selector">
          {Array.from({ length: 20 }, (_, i) => year - 10 + i).map((y) => (
            <div key={y} onClick={() => selectYear(y)}>
              {y}
            </div>
          ))}
        </div>
      )}

      <div className="calendar-grid">
        {days.map((day) => (
          <div key={day} className="day-name">{day}</div>
        ))}

        {Array(firstDay).fill("").map((_, i) => (
          <div key={i}></div>
        ))}

        {Array.from({ length: totalDays }, (_, i) => {
          const dayNumber = i + 1;

          const isToday =
            dayNumber === today.getDate() &&
            monthIndex === today.getMonth() &&
            year === today.getFullYear();

          const dayEvents = events.filter((event) => {
            const eventDate = new Date(event.date);
            return (
              eventDate.getDate() === dayNumber &&
              eventDate.getMonth() === monthIndex &&
              eventDate.getFullYear() === year
            );
          });

          return (
            <div
              key={dayNumber}
              className={`calendar-cell ${isToday ? "today" : ""}`}
            >
              <div className="date-number">{dayNumber}</div>

              {dayEvents.map((event, idx) => (
                <div
                  key={idx}
                  className="event"
                  style={{ backgroundColor: event.color }}
                >
                  {event.title}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
