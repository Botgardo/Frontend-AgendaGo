"use client"

type ToolDateProps = {
  day: string;
  month: string;
  year: string;
  onDayChange: (value: string) => void;
  onMonthChange: (value: string) => void;
  onYearChange: (value: string) => void;
}

export default function ToolDate({
  day,
  month,
  year,
  onDayChange,
  onMonthChange,
  onYearChange,
}: ToolDateProps) {
  return (
    <>
      <div className="toolbar-label">Citas programadas para</div>
      <span className="date-fields">
        <input
          type="text"
          maxLength={2}
          placeholder="DD"
          value={day}
          onChange={(e) => onDayChange(e.target.value)}
        />
        <input
          type="text"
          maxLength={2}
          placeholder="MM"
          value={month}
          onChange={(e) => onMonthChange(e.target.value)}
        />
        <input
          type="text"
          maxLength={4}
          placeholder="YYYY"
          value={year}
          onChange={(e) => onYearChange(e.target.value)}
        />
      </span>
    </>
  )
}