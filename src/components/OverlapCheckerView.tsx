import React from 'react';
import { ArrowLeftRight } from 'lucide-react';
import {
  STAFF_NAMES,
  WEEKDAYS,
  getSharedOfficeDays,
  getStaffByName,
  getStatusLabel,
  type DutyStatus,
} from '../data/schedule';

interface OverlapCheckerViewProps {
  firstStaffName: string;
  secondStaffName: string;
  onChangeFirstStaff: (name: string) => void;
  onChangeSecondStaff: (name: string) => void;
  onSwapStaff: () => void;
}

function getStatusTextClass(status: DutyStatus): string {
  switch (status) {
    case 'OFFICE':
      return 'text-[#83e0cf] font-medium';
    case 'WFH':
      return 'text-[#9aa4b2]';
    case 'OFF':
      return 'text-[#f4b975]';
  }
}

export const OverlapCheckerView: React.FC<OverlapCheckerViewProps> = ({
  firstStaffName,
  secondStaffName,
  onChangeFirstStaff,
  onChangeSecondStaff,
  onSwapStaff,
}) => {
  const firstStaff = getStaffByName(firstStaffName);
  const secondStaff = getStaffByName(secondStaffName);
  const isSameStaff = firstStaffName === secondStaffName;

  const sharedDays =
    firstStaff && secondStaff && !isSameStaff
      ? getSharedOfficeDays(firstStaff, secondStaff)
      : [];

  return (
    <div className="space-y-6 sm:space-y-8">
      <section className="space-y-5 pb-6 border-b border-[#262d3a]">
        <div className="space-y-1.5">
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#edf0f5]">
            Meet at Office Checker
          </h2>
          <p className="text-sm leading-relaxed text-[#9aa4b2]">
            Select two different staff members to check which weekdays they are in the office together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-end">
          <div>
            <label
              htmlFor="first-staff-select"
              className="block text-sm sm:text-xs font-medium text-[#9aa4b2] mb-2 sm:mb-1.5"
            >
              First Staff Member
            </label>
            <select
              id="first-staff-select"
              value={firstStaffName}
              onChange={(e) => onChangeFirstStaff(e.target.value)}
              className="schedule-select w-full h-12 sm:h-10 rounded-md border border-[#323b4b] bg-[#141820] px-3.5 sm:px-3 text-base sm:text-sm font-medium text-[#edf0f5] transition-colors hover:border-[#49556a] focus:border-[#5bc4b3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5bc4b3]/30 cursor-pointer"
            >
              {STAFF_NAMES.map((name) => (
                <option
                  key={name}
                  value={name}
                  disabled={name === secondStaffName}
                  className="bg-[#141820] text-[#edf0f5] disabled:text-[#525c6b]"
                >
                  {name === secondStaffName ? `${name} (selected)` : name}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onSwapStaff}
            aria-label="Swap selected staff members"
            title="Swap selected staff members"
            className="h-11 sm:h-10 min-w-[44px] px-4 sm:px-3 inline-flex items-center justify-center rounded-md border border-[#323b4b] bg-[#141820] text-[#9aa4b2] transition-colors hover:bg-[#1b212c] hover:text-[#edf0f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5bc4b3]/40 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
            <span className="ml-2 text-sm font-medium md:hidden">Swap Staff</span>
          </button>

          <div>
            <label
              htmlFor="second-staff-select"
              className="block text-sm sm:text-xs font-medium text-[#9aa4b2] mb-2 sm:mb-1.5"
            >
              Second Staff Member
            </label>
            <select
              id="second-staff-select"
              value={secondStaffName}
              onChange={(e) => onChangeSecondStaff(e.target.value)}
              className="schedule-select w-full h-12 sm:h-10 rounded-md border border-[#323b4b] bg-[#141820] px-3.5 sm:px-3 text-base sm:text-sm font-medium text-[#edf0f5] transition-colors hover:border-[#49556a] focus:border-[#5bc4b3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5bc4b3]/30 cursor-pointer"
            >
              {STAFF_NAMES.map((name) => (
                <option
                  key={name}
                  value={name}
                  disabled={name === firstStaffName}
                  className="bg-[#141820] text-[#edf0f5] disabled:text-[#525c6b]"
                >
                  {name === firstStaffName ? `${name} (selected)` : name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {firstStaff && secondStaff && !isSameStaff && (
        <>
          <section
            aria-label="Common office duty days result"
            className="rounded-md border border-[#262d3a] bg-[#141820] overflow-hidden"
          >
            {/* Mobile stacked result summary */}
            <div
              className={`sm:hidden px-4 py-4 space-y-2 ${
                sharedDays.length > 0 ? 'bg-[#112220]/60' : 'bg-transparent'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-[#edf0f5]">
                  {firstStaff.name} &amp; {secondStaff.name}
                </span>
                <span className="text-sm font-mono tabular-nums text-[#cbd2dc] shrink-0">
                  {sharedDays.length} {sharedDays.length === 1 ? 'day' : 'days'}
                </span>
              </div>
              <p className="text-xs font-medium text-[#9aa4b2] pt-0.5">
                Together in Office On
              </p>
              <p className="text-base font-medium leading-relaxed">
                {sharedDays.length > 0 ? (
                  <span className="text-[#83e0cf]">{sharedDays.join(', ')}</span>
                ) : (
                  <span className="text-[#9aa4b2]">No common office duty days</span>
                )}
              </p>
            </div>

            {/* Desktop table result summary */}
            <table className="hidden sm:table w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#262d3a] bg-[#1a1f29] text-xs font-medium text-[#9aa4b2]">
                  <th scope="col" className="px-4 py-3 w-52">
                    Staff Pair
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Together in Office On
                  </th>
                  <th scope="col" className="px-4 py-3 text-right w-24">
                    Days
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className={sharedDays.length > 0 ? 'bg-[#112220]/60' : 'bg-transparent'}>
                  <th scope="row" className="px-4 py-5 font-semibold text-[#edf0f5] whitespace-nowrap">
                    {firstStaff.name} &amp; {secondStaff.name}
                  </th>
                  <td className="px-4 py-5 text-base font-medium leading-relaxed">
                    {sharedDays.length > 0 ? (
                      <span className="text-[#83e0cf]">{sharedDays.join(', ')}</span>
                    ) : (
                      <span className="text-[#9aa4b2]">
                        No common office duty days
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-5 text-right font-mono tabular-nums text-[#edf0f5] text-base">
                    {sharedDays.length}
                  </td>
                </tr>
              </tbody>
            </table>
          </section>

          <section aria-label="Side-by-side weekday comparison" className="space-y-3">
            <h3 className="text-sm font-medium text-[#9aa4b2]">
              Day-by-Day Comparison
            </h3>

            {/* Mobile vertical comparison list: no horizontal scroll */}
            <div className="sm:hidden rounded-md border border-[#262d3a] bg-[#141820] divide-y divide-[#262d3a] overflow-hidden">
              {WEEKDAYS.map((day) => {
                const firstStatus = firstStaff.days[day];
                const secondStatus = secondStaff.days[day];
                const meetTogether =
                  firstStatus === 'OFFICE' && secondStatus === 'OFFICE';
                return (
                  <div
                    key={day}
                    className={`px-4 py-3.5 space-y-2 ${
                      meetTogether ? 'bg-[#122926]/65' : 'bg-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[15px] font-semibold text-[#edf0f5]">
                        {day}
                      </span>
                      <span
                        className={`text-sm font-semibold text-right ${
                          meetTogether ? 'text-[#83e0cf]' : 'text-[#6b7687]'
                        }`}
                      >
                        {meetTogether ? 'In office together' : 'No overlap'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 pt-0.5 text-sm">
                      <div className="min-w-0">
                        <span className="block text-xs text-[#9aa4b2] truncate">
                          {firstStaff.name}
                        </span>
                        <span className={`block mt-0.5 ${getStatusTextClass(firstStatus)}`}>
                          {getStatusLabel(firstStatus)}
                        </span>
                      </div>
                      <div className="min-w-0 text-right">
                        <span className="block text-xs text-[#9aa4b2] truncate">
                          {secondStaff.name}
                        </span>
                        <span className={`block mt-0.5 ${getStatusTextClass(secondStatus)}`}>
                          {getStatusLabel(secondStatus)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop side-by-side comparison table */}
            <div className="hidden sm:block rounded-md border border-[#262d3a] bg-[#141820] overflow-hidden">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#262d3a] bg-[#1a1f29] text-xs font-medium text-[#9aa4b2]">
                    <th scope="col" className="px-4 py-3">
                      Weekday
                    </th>
                    <th scope="col" className="px-4 py-3">
                      {firstStaff.name}
                    </th>
                    <th scope="col" className="px-4 py-3">
                      {secondStaff.name}
                    </th>
                    <th scope="col" className="px-4 py-3 text-right">
                      Meet at Office
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#262d3a]">
                  {WEEKDAYS.map((day) => {
                    const firstStatus = firstStaff.days[day];
                    const secondStatus = secondStaff.days[day];
                    const meetTogether =
                      firstStatus === 'OFFICE' && secondStatus === 'OFFICE';
                    return (
                      <tr
                        key={day}
                        className={
                          meetTogether
                            ? 'bg-[#122926]/65'
                            : 'hover:bg-[#191e27] transition-colors'
                        }
                      >
                        <th scope="row" className="px-4 py-3 font-medium text-[#edf0f5]">
                          {day}
                        </th>
                        <td className={`px-4 py-3 ${getStatusTextClass(firstStatus)}`}>
                          {getStatusLabel(firstStatus)}
                        </td>
                        <td className={`px-4 py-3 ${getStatusTextClass(secondStatus)}`}>
                          {getStatusLabel(secondStatus)}
                        </td>
                        <td
                          className={`px-4 py-3 text-right font-medium ${
                            meetTogether ? 'text-[#83e0cf]' : 'text-[#6b7687]'
                          }`}
                        >
                          {meetTogether ? 'Yes' : 'No'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
};
