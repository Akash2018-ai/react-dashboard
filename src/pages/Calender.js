import React, { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import PageShell, { Panel } from "../components/PageShell";

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Dummy events, keyed by "YYYY-M-D". Replace with your own data or an API.
const events = {
  "2026-12-8": [{ title: "Team meeting", time: "10:00 AM", color: "bg-blue-500" }],
  "2026-12-12": [{ title: "Design review", time: "2:30 PM", color: "bg-cyan-500" }],
  "2026-12-18": [
    { title: "Product launch", time: "11:00 AM", color: "bg-green-500" },
    { title: "Client call", time: "4:00 PM", color: "bg-yellow-500" },
  ],
  "2026-12-25": [{ title: "Holiday", time: "All day", color: "bg-red-500" }],
};

const keyOf = (y, m, d) => `${y}-${m + 1}-${d}`;

const getDaysInMonth = (date) => {
  const y = date.getFullYear();
  const m = date.getMonth();
  const days = [];
  for (let i = 0; i < new Date(y, m, 1).getDay(); i++) days.push(null);
  for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) days.push(d);
  return days;
};

const Calender = () => {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [selected, setSelected] = useState(today.getDate());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const days = getDaysInMonth(currentDate);

  const go = (delta) => {
    setCurrentDate(new Date(year, month + delta, 1));
    setSelected(null);
  };

  const isToday = (d) =>
    d === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  const selectedEvents = selected ? events[keyOf(year, month, selected)] || [] : [];

  return (
    <PageShell title="Calendar" subtitle="Plan your month at a glance">
      <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12">
        {/* Month grid */}
        <Panel className="min-w-0 lg:col-span-8">
          <div className="mb-3 flex items-center justify-between sm:mb-4">
            <h2 className="text-base font-semibold text-gray-900">
              {currentDate.toLocaleString("default", { month: "long" })} {year}
            </h2>
            <div className="flex gap-1">
              <button
                onClick={() => go(-1)}
                aria-label="Previous month"
                className="rounded-md border border-gray-300 p-2 text-gray-600 hover:bg-gray-50 sm:p-1.5"
              >
                <FiChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next month"
                className="rounded-md border border-gray-300 p-2 text-gray-600 hover:bg-gray-50 sm:p-1.5"
              >
                <FiChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 border-l border-t border-gray-200 text-sm">
            {daysOfWeek.map((d) => (
              <div
                key={d}
                className="border-b border-r border-gray-200 bg-gray-50 py-2 text-center text-xs font-medium uppercase tracking-wide text-gray-500"
              >
                <span className="sm:hidden">{d[0]}</span>
                <span className="hidden sm:inline">{d}</span>
              </div>
            ))}

            {days.map((day, i) => {
              const dayEvents = day ? events[keyOf(year, month, day)] || [] : [];
              return (
                <button
                  key={i}
                  disabled={!day}
                  onClick={() => setSelected(day)}
                  className={`flex h-14 min-w-0 flex-col items-center border-b border-r border-gray-200 p-1 text-left sm:h-20 sm:items-start sm:p-1.5 lg:h-24 ${
                    day ? "hover:bg-blue-50" : "bg-gray-50"
                  } ${selected === day && day ? "bg-blue-50 ring-1 ring-inset ring-blue-500" : ""}`}
                >
                  {day && (
                    <>
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                          isToday(day) ? "bg-blue-600 text-white" : "text-gray-700"
                        }`}
                      >
                        {day}
                      </span>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {dayEvents.map((e, k) => (
                          <span key={k} className={`h-1.5 w-1.5 rounded-full ${e.color}`} />
                        ))}
                      </div>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </Panel>

        {/* Selected day */}
        <Panel
          title={selected ? `${currentDate.toLocaleString("default", { month: "short" })} ${selected}` : "Select a day"}
          className="min-w-0 lg:col-span-4"
        >
          {selectedEvents.length === 0 ? (
            <p className="text-sm text-gray-500">No events for this day.</p>
          ) : (
            <ul className="space-y-3">
              {selectedEvents.map((e, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${e.color}`} />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-800">{e.title}</p>
                    <p className="text-xs text-gray-500">{e.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </PageShell>
  );
};

export default Calender;