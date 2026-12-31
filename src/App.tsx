/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { STAFF_NAMES } from './data/schedule';
import { StaffScheduleView } from './components/StaffScheduleView';
import { OverlapCheckerView } from './components/OverlapCheckerView';

type ActiveView = 'staff' | 'overlap';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('staff');
  const [selectedStaff, setSelectedStaff] = useState<string>(STAFF_NAMES[0]);
  const [selectedOverlapStaff, setSelectedOverlapStaff] = useState<string[]>([
    STAFF_NAMES[0],
    STAFF_NAMES[3],
  ]);

  const handleChangeOverlapStaff = (index: number, name: string) => {
    setSelectedOverlapStaff((prev) =>
      prev.map((current, i) => (i === index ? name : current)),
    );
  };

  const handleSwapOverlapStaff = () => {
    setSelectedOverlapStaff((prev) => {
      if (prev.length !== 2) {
        return prev;
      }
      return [prev[1], prev[0]];
    });
  };

  const handleAddOverlapStaff = () => {
    setSelectedOverlapStaff((prev) => {
      const nextAvailable = STAFF_NAMES.find((name) => !prev.includes(name));
      if (!nextAvailable) {
        return prev;
      }
      return [...prev, nextAvailable];
    });
  };

  const handleRemoveOverlapStaff = (index: number) => {
    setSelectedOverlapStaff((prev) => {
      if (prev.length <= 2) {
        return prev;
      }
      return prev.filter((_, i) => i !== index);
    });
  };

  return (
    <div className="min-h-screen bg-[#0e1116] text-[#edf0f5] flex flex-col">
      <header className="border-b border-[#262d3a] bg-[#0e1116]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActiveView('staff')}
            className="text-base sm:text-lg font-semibold tracking-tight text-[#edf0f5] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:underline py-2"
          >
            Team Duty Schedule
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-5 sm:py-10">
        <div
          role="tablist"
          aria-label="Schedule options"
          className="grid grid-cols-2 w-full sm:inline-flex sm:w-auto items-center gap-1 p-1 mb-6 sm:mb-8 rounded-md bg-[#141820] border border-[#262d3a]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeView === 'staff'}
            onClick={() => setActiveView('staff')}
            className={`min-h-[44px] sm:min-h-0 px-3 sm:px-4 py-2.5 sm:py-2 text-sm font-medium text-center rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'staff'
                ? 'bg-[#222936] text-[#edf0f5]'
                : 'text-[#9aa4b2] hover:text-[#edf0f5]'
            }`}
          >
            Staff Schedule
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeView === 'overlap'}
            onClick={() => setActiveView('overlap')}
            className={`min-h-[44px] sm:min-h-0 px-3 sm:px-4 py-2.5 sm:py-2 text-sm font-medium text-center rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'overlap'
                ? 'bg-[#222936] text-[#edf0f5]'
                : 'text-[#9aa4b2] hover:text-[#edf0f5]'
            }`}
          >
            Meet at Office
          </button>
        </div>

        {activeView === 'staff' && (
          <StaffScheduleView
            selectedStaff={selectedStaff}
            onSelectStaff={setSelectedStaff}
          />
        )}

        {activeView === 'overlap' && (
          <OverlapCheckerView
            selectedStaffNames={selectedOverlapStaff}
            onChangeStaff={handleChangeOverlapStaff}
            onAddStaff={handleAddOverlapStaff}
            onRemoveStaff={handleRemoveOverlapStaff}
            onSwapStaff={handleSwapOverlapStaff}
          />
        )}
      </main>

      <footer className="border-t border-[#1e242f] py-5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center sm:text-left text-xs sm:text-sm text-[#6b7687] leading-relaxed">
          <span>{STAFF_NAMES.length} staff members · Monday to Sunday weekly schedule</span>
        </div>
      </footer>
    </div>
  );
}
