import React, { useState, useRef, useEffect } from 'react';
import { 
  format, startOfMonth, endOfMonth, eachDayOfInterval,
  isSameMonth, isSameDay, addMonths, subMonths,
  startOfWeek, endOfWeek, isToday
} from 'date-fns';
import clsx from 'clsx';

const DatePicker = ({ value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const inputRef = useRef(null);
  const calendarRef = useRef(null);

  // Convert value (string) -> Date object for calendar highlight
  const selectedDate = value ? new Date(value + "T00:00:00") : null;

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(event.target) &&
        inputRef.current &&
        !inputRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDateSelect = (dateObj) => {
    const formatted = format(dateObj, "yyyy-MM-dd");
    onChange(formatted);
    setIsOpen(false);
  };

  const navigateMonth = (dir) => {
    setCurrentMonth((prev) =>
      dir === "next" ? addMonths(prev, 1) : subMonths(prev, 1)
    );
  };

  const goToToday = () => {
    const today = new Date();
    const formatted = format(today, "yyyy-MM-dd");
    onChange(formatted);
    setCurrentMonth(today);
    setIsOpen(false);
  };

  // Calendar generation
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd,
  });

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="relative">
      {/* Input */}
      <div
        ref={inputRef}
        onClick={() => setIsOpen(!isOpen)}
        className={clsx(
          "flex items-center justify-between w-full px-4 py-3",
          "border-2 border-gray-200 rounded-2xl bg-white",
          "cursor-pointer transition-all duration-200 shadow-sm",
          "hover:border-blue-400"
        )}
      >
        <span
          className={clsx(
            "font-medium",
            selectedDate ? "text-gray-900" : "text-gray-400"
          )}
        >
          {selectedDate
            ? format(selectedDate, "MMM dd, yyyy")
            : "Select date"}
        </span>

        <div className="flex items-center gap-2">
          {selectedDate && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onChange(null);
              }}
              className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg
                className="w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}

          <svg
            className="w-6 h-6 text-blue-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
      </div>

      {/* Calendar */}
      {isOpen && (
        <div
          ref={calendarRef}
          className="absolute top-full left-0 mt-2 z-50 animate-in fade-in-0 zoom-in-95"
        >
          <div
            className={clsx(
              "bg-white rounded-3xl shadow-2xl border border-gray-100",
              "p-6 w-80 backdrop-blur-lg bg-white/95"
            )}
          >
            {/* Month Header */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => navigateMonth("prev")}
                className="p-2 hover:bg-gray-100 rounded-2xl transition-colors"
              >
                <svg
                  className="w-5 h-5 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              <h3 className="text-lg font-semibold text-gray-900">
                {format(currentMonth, "MMMM yyyy")}
              </h3>

              <button
                onClick={() => navigateMonth("next")}
                className="p-2 hover:bg-gray-100 rounded-2xl transition-colors"
              >
                <svg
                  className="w-5 h-5 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>

            {/* Weekdays */}
            <div className="grid grid-cols-7 gap-1 mb-3">
              {weekdays.map((d) => (
                <div
                  key={d}
                  className="text-center text-sm font-medium text-gray-500 py-2"
                >
                  {d}
                </div>
              ))}
            </div>

            {/* Days */}
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((day) => {
                const isCurrentMonthDay = isSameMonth(day, currentMonth);
                const isSelected = selectedDate && isSameDay(day, selectedDate);
                const isTodayDate = isToday(day);

                return (
                  <button
                    key={day.toISOString()}
                    onClick={() => handleDateSelect(day)}
                    className={clsx(
                      "h-12 rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95",

                      !isCurrentMonthDay && "text-gray-300",
                      isCurrentMonthDay &&
                        !isSelected &&
                        !isTodayDate &&
                        "text-gray-700 hover:bg-blue-50",
                      isTodayDate &&
                        !isSelected &&
                        "bg-blue-100 text-blue-600 font-semibold",
                      isSelected &&
                        "bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg scale-105"
                    )}
                  >
                    {format(day, "d")}
                  </button>
                );
              })}
            </div>

            {/* Footer Buttons */}
            <div className="flex justify-between mt-6 pt-4 border-t border-gray-100">
              <button
                onClick={goToToday}
                className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-xl font-medium transition-colors"
              >
                Today
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-xl font-medium transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DatePicker;
