import React, { useState, useRef, useEffect } from "react";

export default function ProDatePicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  // Close popup on outside click
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // build days
  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const daysArray = Array(firstDay).fill(null)
    .concat(Array.from({ length: daysInMonth }, (_, i) => i + 1));

  const formatDate = (y, m, d) =>
    `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

  return (
    <div className="relative" ref={ref}>
      {/* Input UI */}
      <div
        onClick={() => setOpen(!open)}
        className="
          flex items-center gap-2 cursor-pointer bg-white
          px-4 py-2 rounded-xl border border-gray-300 hover:border-gray-400
          shadow-sm transition
        "
      >
        <span className="text-gray-400">📅</span>
        <span className="text-gray-700">
          {value ? value : "Select Date"}
        </span>
      </div>

      {/* Popup Calendar */}
      {open && (
        <div
          className="
            absolute top-full mt-2 w-80 bg-white rounded-2xl shadow-xl p-4
            animate-[fadeIn_0.2s_ease-out]
            z-50 border border-gray-200
          "
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={() => {
                if (viewMonth === 0) {
                  setViewMonth(11);
                  setViewYear(viewYear - 1);
                } else {
                  setViewMonth(viewMonth - 1);
                }
              }}
              className="text-gray-600 text-xl"
            >
              ‹
            </button>

            <span className="font-semibold text-gray-800">
              {monthNames[viewMonth]} {viewYear}
            </span>

            <button
              onClick={() => {
                if (viewMonth === 11) {
                  setViewMonth(0);
                  setViewYear(viewYear + 1);
                } else {
                  setViewMonth(viewMonth + 1);
                }
              }}
              className="text-gray-600 text-xl"
            >
              ›
            </button>
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-2 text-center text-gray-500 text-sm mb-2">
            <span>Su</span><span>Mo</span><span>Tu</span><span>We</span>
            <span>Th</span><span>Fr</span><span>Sa</span>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {daysArray.map((d, idx) => (
              <div key={idx}>
                {d ? (
                  <div
                    onClick={() => {
                      onChange(formatDate(viewYear, viewMonth, d));
                      setOpen(false);
                    }}
                    className="
                      cursor-pointer py-2 rounded-lg text-gray-800 
                      hover:bg-blue-600 hover:text-white transition
                    "
                  >
                    {d}
                  </div>
                ) : (
                  <div></div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
