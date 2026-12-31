import React from 'react';
import {
  SHORT_DAY_LABELS,
  STAFF_NAMES,
  WEEKDAYS,
  getDaysByStatus,
  getStaffByName,
  getStatusLabel,
  type DutyStatus,
} from '../data/schedule';

interface StaffScheduleViewProps {
  selectedStaff: string;
  onSelectStaff: (name: string) => void;
}

function getStatusCellClasses(status: DutyStatus): string {
  switch (status) {
    case 'OFFICE':
      return 'bg-[#122926] text-[#83e0cf] border-[#1f4740]';
    case 'WFH':
      return 'bg-[#181c24] text-[#cbd2dc] border-[#262d3a]';
    case 'OFF':
      return 'bg-[#2c1e10] text-[#f4b975] border-[#4c3318]';
  }
}

export const StaffScheduleView: React.FC<StaffScheduleViewProps> = ({
  selectedStaff,
  onSelectStaff,
}) => {
  const staff = getStaffByName(selectedStaff);

  const officeDays = staff ? getDaysByStatus(staff, 'OFFICE') : [];
  const wfhDays = staff ? getDaysByStatus(staff, 'WFH') : [];
  const offDays = staff ? getDaysByStatus(staff, 'OFF') : [];

  const summaryRows = [
    {
      label: 'Office Duty',
      days: officeDays,
      emptyText: 'None',
      accentText: 'text-[#83e0cf]',
      rowBg: 'bg-[#112220]/60',
    },
    {
      label: 'WFH',
      days: wfhDays,
      emptyText: 'None',
      accentText: 'text-[#cbd2dc]',
      rowBg: 'bg-transparent',
    },
    {
      label: 'Off Day',
      days: offDays,
      emptyText: 'None',
      accentText: 'text-[#f4b975]',
      rowBg: 'bg-[#261a0e]/50',
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-6 border-b border-[#262d3a]">
        <div className="space-y-1.5">
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#edf0f5]">
            Individual Staff Schedule
          </h2>
          <p className="text-sm sm:text-sm leading-relaxed text-[#9aa4b2]">
            Select a staff member to view their office duty, work from home, and off days.
          </p>
        </div>

        <div className="w-full sm:w-72 shrink-0">
          <label
            htmlFor="staff-select"
            className="block text-sm sm:text-xs font-medium text-[#9aa4b2] mb-2 sm:mb-1.5"
          >
            Staff Name
          </label>
          <select
            id="staff-select"
            value={selectedStaff}
            onChange={(e) => onSelectStaff(e.target.value)}
            className="schedule-select w-full h-12 sm:h-10 rounded-md border border-[#323b4b] bg-[#141820] px-3.5 sm:px-3 text-base sm:text-sm font-medium text-[#edf0f5] transition-colors hover:border-[#49556a] focus:border-[#5bc4b3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5bc4b3]/30 cursor-pointer"
          >
            {STAFF_NAMES.map((name) => (
              <option key={name} value={name} className="bg-[#141820] text-[#edf0f5]">
                {name}
              </option>
            ))}
          </select>
        </div>
      </section>

      {staff && (
        <>
          <section aria-label={`Schedule summary for ${staff.name}`} className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
              <h3 className="text-lg sm:text-base font-semibold text-[#edf0f5]">
                {staff.name}
              </h3>
              <span className="text-sm sm:text-xs text-[#9aa4b2] tabular-nums font-mono">
                {officeDays.length} office · {wfhDays.length} WFH · {offDays.length} off
              </span>
            </div>

            {/* Mobile summary layout: stacked rows, no horizontal scrolling */}
            <div className="sm:hidden rounded-md border border-[#262d3a] bg-[#141820] divide-y divide-[#262d3a] overflow-hidden">
              {summaryRows.map((row) => (
                <div key={row.label} className={`px-4 py-4 space-y-1.5 ${row.rowBg}`}>
                  <div className="flex items-center justify-between gap-3">
                    <span className={`text-sm font-semibold ${row.accentText}`}>
                      {row.label}
                    </span>
                    <span className="text-sm font-mono tabular-nums text-[#cbd2dc]">
                      {row.days.length} {row.days.length === 1 ? 'day' : 'days'}
                    </span>
                  </div>
                  <p className="text-[15px] text-[#edf0f5] leading-relaxed">
                    {row.days.length > 0 ? (
                      row.days.join(', ')
                    ) : (
                      <span className="text-[#6b7687]">{row.emptyText}</span>
                    )}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop summary table */}
            <div className="hidden sm:block rounded-md border border-[#262d3a] bg-[#141820] overflow-hidden">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#262d3a] bg-[#1a1f29] text-xs font-medium text-[#9aa4b2]">
                    <th scope="col" className="px-4 py-3 w-44">
                      Duty Type
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Weekdays
                    </th>
                    <th scope="col" className="px-4 py-3 text-right w-24">
                      Days
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#262d3a]">
                  {summaryRows.map((row) => (
                    <tr key={row.label} className={row.rowBg}>
                      <th
                        scope="row"
                        className={`px-4 py-4 font-semibold whitespace-nowrap ${row.accentText}`}
                      >
                        {row.label}
                      </th>
                      <td className="px-4 py-4 text-[#edf0f5] leading-relaxed">
                        {row.days.length > 0 ? (
                          row.days.join(', ')
                        ) : (
                          <span className="text-[#6b7687]">{row.emptyText}</span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-right font-mono tabular-nums text-[#cbd2dc]">
                        {row.days.length}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-label="Weekly calendar view" className="space-y-3">
            <h3 className="text-sm font-medium text-[#9aa4b2]">
              Weekly Day-by-Day View
            </h3>

            {/* Mobile vertical day-by-day list: readable without zooming */}
            <div className="sm:hidden rounded-md border border-[#262d3a] bg-[#141820] divide-y divide-[#262d3a] overflow-hidden">
              {WEEKDAYS.map((day) => {
                const status = staff.days[day];
                const mobileRowStyle =
                  status === 'OFFICE'
                    ? 'bg-[#122926] text-[#83e0cf]'
                    : status === 'OFF'
                      ? 'bg-[#2c1e10] text-[#f4b975]'
                      : 'bg-[#141820] text-[#cbd2dc]';
                return (
                  <div
                    key={day}
                    className={`flex items-center justify-between gap-4 px-4 py-3.5 ${mobileRowStyle}`}
                  >
                    <span className="text-[15px] font-medium text-[#edf0f5]">
                      {day}
                    </span>
                    <span className="text-[15px] font-semibold text-right whitespace-nowrap">
                      {getStatusLabel(status)}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Desktop horizontal 7-day calendar table */}
            <div className="hidden sm:block overflow-x-auto rounded-md border border-[#262d3a] bg-[#141820]">
              <table className="w-full border-collapse text-center text-sm">
                <thead>
                  <tr className="border-b border-[#262d3a] bg-[#1a1f29] text-xs font-medium text-[#9aa4b2]">
                    {WEEKDAYS.map((day) => (
                      <th key={day} scope="col" className="px-3 py-2.5 font-medium">
                        <span className="hidden md:inline">{day}</span>
                        <span className="md:hidden">{SHORT_DAY_LABELS[day]}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    {WEEKDAYS.map((day) => {
                      const status = staff.days[day];
                      return (
                        <td
                          key={day}
                          className={`px-3 py-4 font-medium border-r last:border-r-0 ${getStatusCellClasses(status)}`}
                        >
                          {getStatusLabel(status)}
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
};
