import React from 'react';
import { ArrowLeftRight, Plus, X } from 'lucide-react';
import {
  STAFF_NAMES,
  WEEKDAYS,
  getCommonOfficeDays,
  getStaffByName,
  getStatusLabel,
  type DutyStatus,
  type StaffSchedule,
} from '../data/schedule';

interface OverlapCheckerViewProps {
  selectedStaffNames: string[];
  onChangeStaff: (index: number, name: string) => void;
  onAddStaff: () => void;
  onRemoveStaff: (index: number) => void;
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

function formatStaffList(names: string[]): string {
  if (names.length === 0) return '';
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]} & ${names[1]}`;
  return `${names.slice(0, -1).join(', ')} & ${names[names.length - 1]}`;
}

export const OverlapCheckerView: React.FC<OverlapCheckerViewProps> = ({
  selectedStaffNames,
  onChangeStaff,
  onAddStaff,
  onRemoveStaff,
  onSwapStaff,
}) => {
  const staffMembers = selectedStaffNames
    .map((name) => getStaffByName(name))
    .filter((member): member is StaffSchedule => Boolean(member));

  const uniqueCount = new Set(selectedStaffNames).size;
  const hasDuplicates = uniqueCount !== selectedStaffNames.length;
  const isTwoStaff = selectedStaffNames.length === 2;
  const canAddMore = selectedStaffNames.length < STAFF_NAMES.length;

  const sharedDays =
    staffMembers.length >= 2 && !hasDuplicates
      ? getCommonOfficeDays(staffMembers)
      : [];

  const staffPairLabel = formatStaffList(staffMembers.map((member) => member.name));

  return (
    <div className="space-y-6 sm:space-y-8">
      <section className="space-y-5 pb-6 border-b border-[#262d3a]">
        <div className="space-y-1.5">
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#edf0f5]">
            Meet at Office Checker
          </h2>
          <p className="text-sm leading-relaxed text-[#9aa4b2]">
            Select two or more different staff members to check which weekdays they are all in the office together.
          </p>
        </div>

        {isTwoStaff ? (
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-end">
            <div>
              <label
                htmlFor="overlap-staff-select-0"
                className="block text-sm sm:text-xs font-medium text-[#9aa4b2] mb-2 sm:mb-1.5"
              >
                Staff Member 1
              </label>
              <select
                id="overlap-staff-select-0"
                value={selectedStaffNames[0]}
                onChange={(e) => onChangeStaff(0, e.target.value)}
                className="schedule-select w-full h-12 sm:h-10 rounded-md border border-[#323b4b] bg-[#141820] px-3.5 sm:px-3 text-base sm:text-sm font-medium text-[#edf0f5] transition-colors hover:border-[#49556a] focus:border-[#5bc4b3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5bc4b3]/30 cursor-pointer"
              >
                {STAFF_NAMES.map((name) => {
                  const isTaken =
                    name !== selectedStaffNames[0] &&
                    selectedStaffNames.includes(name);
                  return (
                    <option
                      key={name}
                      value={name}
                      disabled={isTaken}
                      className="bg-[#141820] text-[#edf0f5] disabled:text-[#525c6b]"
                    >
                      {isTaken ? `${name} (selected)` : name}
                    </option>
                  );
                })}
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
                htmlFor="overlap-staff-select-1"
                className="block text-sm sm:text-xs font-medium text-[#9aa4b2] mb-2 sm:mb-1.5"
              >
                Staff Member 2
              </label>
              <select
                id="overlap-staff-select-1"
                value={selectedStaffNames[1]}
                onChange={(e) => onChangeStaff(1, e.target.value)}
                className="schedule-select w-full h-12 sm:h-10 rounded-md border border-[#323b4b] bg-[#141820] px-3.5 sm:px-3 text-base sm:text-sm font-medium text-[#edf0f5] transition-colors hover:border-[#49556a] focus:border-[#5bc4b3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5bc4b3]/30 cursor-pointer"
              >
                {STAFF_NAMES.map((name) => {
                  const isTaken =
                    name !== selectedStaffNames[1] &&
                    selectedStaffNames.includes(name);
                  return (
                    <option
                      key={name}
                      value={name}
                      disabled={isTaken}
                      className="bg-[#141820] text-[#edf0f5] disabled:text-[#525c6b]"
                    >
                      {isTaken ? `${name} (selected)` : name}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-end">
            {selectedStaffNames.map((selectedName, index) => (
              <div key={index}>
                <label
                  htmlFor={`overlap-staff-select-${index}`}
                  className="block text-sm sm:text-xs font-medium text-[#9aa4b2] mb-2 sm:mb-1.5"
                >
                  Staff Member {index + 1}
                </label>
                <div className="flex items-center gap-2">
                  <select
                    id={`overlap-staff-select-${index}`}
                    value={selectedName}
                    onChange={(e) => onChangeStaff(index, e.target.value)}
                    className="schedule-select flex-1 min-w-0 h-12 sm:h-10 rounded-md border border-[#323b4b] bg-[#141820] px-3.5 sm:px-3 text-base sm:text-sm font-medium text-[#edf0f5] transition-colors hover:border-[#49556a] focus:border-[#5bc4b3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5bc4b3]/30 cursor-pointer"
                  >
                    {STAFF_NAMES.map((name) => {
                      const isTaken =
                        name !== selectedName &&
                        selectedStaffNames.includes(name);
                      return (
                        <option
                          key={name}
                          value={name}
                          disabled={isTaken}
                          className="bg-[#141820] text-[#edf0f5] disabled:text-[#525c6b]"
                        >
                          {isTaken ? `${name} (selected)` : name}
                        </option>
                      );
                    })}
                  </select>
                  <button
                    type="button"
                    onClick={() => onRemoveStaff(index)}
                    aria-label={`Remove ${selectedName}`}
                    title={`Remove ${selectedName}`}
                    className="h-12 w-12 sm:h-10 sm:w-10 shrink-0 inline-flex items-center justify-center rounded-md border border-[#323b4b] bg-[#141820] text-[#9aa4b2] transition-colors hover:bg-[#231b1d] hover:border-[#5b3438] hover:text-[#f2a6a6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5bc4b3]/40 cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {canAddMore && (
          <div className="flex items-center">
            <button
              type="button"
              onClick={onAddStaff}
              className="h-11 sm:h-9 px-4 inline-flex items-center justify-center gap-2 rounded-md border border-[#323b4b] bg-[#141820] text-sm font-medium text-[#edf0f5] transition-colors hover:bg-[#1b212c] hover:border-[#49556a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5bc4b3]/40 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4 text-[#83e0cf]" aria-hidden="true" />
              <span>Add Staff Member</span>
            </button>
          </div>
        )}
      </section>

      {staffMembers.length >= 2 && !hasDuplicates && (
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
              <div className="flex items-start justify-between gap-3">
                <span className="text-sm font-semibold text-[#edf0f5] leading-snug">
                  {staffPairLabel}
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
                  <th scope="col" className="px-4 py-3 w-64">
                    {isTwoStaff ? 'Staff Pair' : `Staff Group (${staffMembers.length})`}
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
                  <th scope="row" className="px-4 py-5 font-semibold text-[#edf0f5] align-top leading-relaxed">
                    {staffPairLabel}
                  </th>
                  <td className="px-4 py-5 text-base font-medium leading-relaxed align-top">
                    {sharedDays.length > 0 ? (
                      <span className="text-[#83e0cf]">{sharedDays.join(', ')}</span>
                    ) : (
                      <span className="text-[#9aa4b2]">
                        No common office duty days
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-5 text-right font-mono tabular-nums text-[#edf0f5] text-base align-top">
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
                const meetTogether = staffMembers.every(
                  (member) => member.days[day] === 'OFFICE',
                );
                return (
                  <div
                    key={day}
                    className={`px-4 py-3.5 space-y-2.5 ${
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
                        {meetTogether ? 'All in office' : 'No overlap'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-0.5 text-sm">
                      {staffMembers.map((member, index) => {
                        const status = member.days[day];
                        const isRightColumn = index % 2 === 1;
                        return (
                          <div
                            key={member.name}
                            className={`min-w-0 ${isRightColumn ? 'text-right' : 'text-left'}`}
                          >
                            <span className="block text-xs text-[#9aa4b2] truncate">
                              {member.name}
                            </span>
                            <span className={`block mt-0.5 ${getStatusTextClass(status)}`}>
                              {getStatusLabel(status)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop side-by-side comparison table */}
            <div className="hidden sm:block rounded-md border border-[#262d3a] bg-[#141820] overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#262d3a] bg-[#1a1f29] text-xs font-medium text-[#9aa4b2]">
                    <th scope="col" className="px-4 py-3 whitespace-nowrap">
                      Weekday
                    </th>
                    {staffMembers.map((member) => (
                      <th key={member.name} scope="col" className="px-4 py-3 whitespace-nowrap">
                        {member.name}
                      </th>
                    ))}
                    <th scope="col" className="px-4 py-3 text-right whitespace-nowrap">
                      Meet at Office
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#262d3a]">
                  {WEEKDAYS.map((day) => {
                    const meetTogether = staffMembers.every(
                      (member) => member.days[day] === 'OFFICE',
                    );
                    return (
                      <tr
                        key={day}
                        className={
                          meetTogether
                            ? 'bg-[#122926]/65'
                            : 'hover:bg-[#191e27] transition-colors'
                        }
                      >
                        <th scope="row" className="px-4 py-3 font-medium text-[#edf0f5] whitespace-nowrap">
                          {day}
                        </th>
                        {staffMembers.map((member) => {
                          const status = member.days[day];
                          return (
                            <td
                              key={member.name}
                              className={`px-4 py-3 whitespace-nowrap ${getStatusTextClass(status)}`}
                            >
                              {getStatusLabel(status)}
                            </td>
                          );
                        })}
                        <td
                          className={`px-4 py-3 text-right font-medium whitespace-nowrap ${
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
