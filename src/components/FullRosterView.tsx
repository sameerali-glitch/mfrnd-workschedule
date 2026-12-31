import React from 'react';
import {
  SHORT_DAY_LABELS,
  TEAM_SCHEDULE,
  WEEKDAYS,
  getStatusLabel,
  type DutyStatus,
} from '../data/schedule';

interface FullRosterViewProps {
  onSelectStaff: (name: string) => void;
}

function getRosterCellStyle(status: DutyStatus): string {
  switch (status) {
    case 'OFFICE':
      return 'bg-[#122926] text-[#83e0cf]';
    case 'WFH':
      return 'bg-[#141820] text-[#9aa4b2]';
    case 'OFF':
      return 'bg-[#2c1e10] text-[#f4b975]';
  }
}

export const FullRosterView: React.FC<FullRosterViewProps> = ({ onSelectStaff }) => {
  return (
    <div className="space-y-6">
      <section className="space-y-1.5 pb-6 border-b border-[#262d3a]">
        <h2 className="text-xl font-semibold tracking-tight text-[#edf0f5]">
          Full Team Schedule
        </h2>
        <p className="text-sm text-[#9aa4b2]">
          Complete weekly roster for all {TEAM_SCHEDULE.length} staff members. Select any name to view their individual table.
        </p>
      </section>

      <div className="overflow-x-auto rounded-md border border-[#262d3a] bg-[#141820]">
        <table className="w-full min-w-[780px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#262d3a] bg-[#1a1f29] text-xs font-medium text-[#9aa4b2]">
              <th scope="col" className="px-4 py-3 text-left sticky left-0 bg-[#1a1f29] z-10 border-r border-[#262d3a]">
                Employee
              </th>
              {WEEKDAYS.map((day) => (
                <th
                  key={day}
                  scope="col"
                  className="px-3 py-3 text-center border-r border-[#262d3a] last:border-r-0"
                >
                  <span className="hidden lg:inline">{day}</span>
                  <span className="lg:hidden">{SHORT_DAY_LABELS[day]}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#262d3a]">
            {TEAM_SCHEDULE.map((member) => (
              <tr key={member.name} className="group">
                <th
                  scope="row"
                  className="px-4 py-2.5 text-left font-medium text-[#edf0f5] bg-[#141820] sticky left-0 z-10 border-r border-[#262d3a] whitespace-nowrap"
                >
                  <button
                    type="button"
                    onClick={() => onSelectStaff(member.name)}
                    className="hover:text-[#83e0cf] hover:underline focus-visible:outline-none focus-visible:underline cursor-pointer"
                  >
                    {member.name}
                  </button>
                </th>
                {WEEKDAYS.map((day) => {
                  const status = member.days[day];
                  return (
                    <td
                      key={day}
                      className={`px-3 py-2.5 text-center text-xs font-medium border-r border-[#262d3a] last:border-r-0 whitespace-nowrap ${getRosterCellStyle(status)}`}
                    >
                      {getStatusLabel(status)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center gap-6 text-xs text-[#9aa4b2]">
        <div className="flex items-center gap-2">
          <span className="inline-block w-3 h-3 rounded-xs bg-[#122926] border border-[#1f4740]" aria-hidden="true" />
          <span>Office Duty</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block w-3 h-3 rounded-xs bg-[#181c24] border border-[#323b4b]" aria-hidden="true" />
          <span>Work From Home (WFH)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block w-3 h-3 rounded-xs bg-[#2c1e10] border border-[#4c3318]" aria-hidden="true" />
          <span>Off Day</span>
        </div>
      </div>
    </div>
  );
};
