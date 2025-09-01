import React, { useState } from "react";
import { FaRegCalendarAlt } from "react-icons/fa";

const data = [
  {
    year: "FY-2025-26",
    quarters: [
      { label: "Quarter 1", content: "2023 Q1 report details..." },
      { label: "Quarter 2", content: "2023 Q2 report details..." },
      { label: "Quarter 3", content: "2023 Q3 report details..." },
      { label: "Quarter 4", content: "2023 Q4 report details..." },
    ]
  },
  {
    year: "FY-2024-25",
    quarters: [
      { label: "Quarter 1", content: "2024 Q1 report details..." },
      { label: "Quarter 2", content: "2024 Q2 report details..." },
      { label: "Quarter 3", content: "2024 Q3 report details..." },
      { label: "Quarter 4", content: "2024 Q4 report details..." },
    ]
  },
];

export default function PerformanceReport() {
  const [expandedYear, setExpandedYear] = useState(null);
  const [selectedQuarter, setSelectedQuarter] = useState({ year: null, quarter: null });

  const greyText = "#4F4F4D";
  const sidebarBg = "#4F4F4D";
  const sidebarText = "#fff";

  const handleYearClick = (year) => {
    setExpandedYear(expandedYear === year ? null : year);
  };

  const buttonStyle = {
    background: "transparent",
    border: "1px solid transparent",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
    color: sidebarText,
    width: "100%",
    textAlign: "left",
    transition: "all 0.2s ease",
    textDecoration: "none"
  };

  const handleHover = (e) => {
    e.currentTarget.style.color = "#007AFF";
    e.currentTarget.style.textDecoration = "underline";
    e.currentTarget.style.textDecorationColor = "#007AFF";
    e.currentTarget.style.border = "1px solid #007AFF"; // blue border on hover
  };

  const handleHoverOut = (e) => {
    Object.assign(e.currentTarget.style, buttonStyle);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", background: "#F5F2E9", minHeight: "100vh" }}>
      {/* Page Title */}
      <div style={{ width: "100%", padding: "24px 0 0 0", textAlign: "center" }}>
        <span style={{
          color: greyText,
          fontWeight: "bold",
          fontSize: 22,
          letterSpacing: 1,
          textTransform: "uppercase"
        }}>
          Report Page
        </span>
      </div>

      <div style={{ display: "flex", flex: 1 }}>
        {/* Sidebar */}
        <div style={{
          width: 210,
          background: sidebarBg,
          minHeight: "100vh",
          boxShadow: "2px 0 8px #f0f1f2",
          position: "relative",
          zIndex: 2,
          marginTop: "21px",
        }}>
          {/* Fixed title */}
          <div style={{
            display: "flex",
            alignItems: "center",
            padding: "18px 16px",
            fontSize: 18,
            fontWeight: "bold",
            color: "#fff",
            borderBottom: "1px solid #f0f0f0",
            background: sidebarBg
          }}>
            Reports
          </div>

          <div style={{ padding: "8px" }}>
            {data.map((yearData) => (
              <div key={yearData.year}>
                <button
                  onClick={() => handleYearClick(yearData.year)}
                  style={buttonStyle}
                  onMouseOver={handleHover}
                  onMouseOut={handleHoverOut}
                >
                  {yearData.year}
                </button>

                {expandedYear === yearData.year && (
                  <div style={{ paddingLeft: 10, marginTop: 6 }}>
                    {yearData.quarters.map((q) => (
                      <button
                        key={q.label}
                        onClick={() => setSelectedQuarter({ year: yearData.year, quarter: q.label })}
                        style={{
                          ...buttonStyle,
                          fontSize: "14px",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px"
                        }}
                        onMouseOver={handleHover}
                        onMouseOut={handleHoverOut}
                      >
                        <FaRegCalendarAlt /> {q.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div style={{
          flex: 1,
          padding: "40px 0",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center"
        }}>
          <div style={{
            background: "#fff",
            border: "1px solid #d3dbe6",
            borderRadius: 12,
            padding: "40px 32px",
            minWidth: 320,
            maxWidth: 700,
            color: greyText,
            fontSize: 20,
            boxShadow: "0 4px 24px #e0e8f0",
            textAlign: "center"
          }}>
            {selectedQuarter.year ? (
              <>
                <h1 style={{
                  fontSize: 26,
                  fontWeight: "bold",
                  marginBottom: 20,
                  letterSpacing: 1
                }}>
                  Performance Report
                </h1>

                <h2 style={{
                  marginBottom: 24,
                  fontWeight: 700,
                  letterSpacing: 1
                }}>
                  {selectedQuarter.year} - {selectedQuarter.quarter}
                </h2>

                <div style={{ lineHeight: 1.7, color: "#4E4E4C" }}>
                  {data
                    .find(y => y.year === selectedQuarter.year)
                    ?.quarters.find(q => q.label === selectedQuarter.quarter)?.content}
                </div>
              </>
            ) : (
              "Select a quarter to view report"
            )}
          </div>
        </div>
      </div>
    </div>
  );
}