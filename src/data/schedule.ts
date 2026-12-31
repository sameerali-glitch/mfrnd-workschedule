export const WEEKDAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

export type Weekday = (typeof WEEKDAYS)[number];

export const SHORT_DAY_LABELS: Record<Weekday, string> = {
  Monday: 'Mon',
  Tuesday: 'Tue',
  Wednesday: 'Wed',
  Thursday: 'Thu',
  Friday: 'Fri',
  Saturday: 'Sat',
  Sunday: 'Sun',
};

export type DutyStatus = 'OFFICE' | 'WFH' | 'OFF';

export interface StaffSchedule {
  name: string;
  days: Record<Weekday, DutyStatus>;
}

/**
 * Exact schedule transcribed from the team duty spreadsheet.
 * Blue-green cells = OFFICE, White "WFH" cells = WFH, Orange "Off"/"OFF" cells = OFF.
 */
export const TEAM_SCHEDULE: StaffSchedule[] = [
  {
    name: 'Sameer',
    days: {
      Monday: 'WFH',
      Tuesday: 'OFFICE',
      Wednesday: 'OFFICE',
      Thursday: 'OFFICE',
      Friday: 'OFFICE',
      Saturday: 'WFH',
      Sunday: 'OFF',
    },
  },
  {
    name: 'Abu',
    days: {
      Monday: 'WFH',
      Tuesday: 'OFFICE',
      Wednesday: 'OFFICE',
      Thursday: 'OFFICE',
      Friday: 'OFFICE',
      Saturday: 'WFH',
      Sunday: 'OFF',
    },
  },
  {
    name: 'Sabeel',
    days: {
      Monday: 'WFH',
      Tuesday: 'OFFICE',
      Wednesday: 'OFFICE',
      Thursday: 'OFFICE',
      Friday: 'OFFICE',
      Saturday: 'WFH',
      Sunday: 'OFF',
    },
  },
  {
    name: 'Rohit',
    days: {
      Monday: 'OFFICE',
      Tuesday: 'WFH',
      Wednesday: 'OFFICE',
      Thursday: 'WFH',
      Friday: 'OFFICE',
      Saturday: 'OFFICE',
      Sunday: 'OFF',
    },
  },
  {
    name: 'Jerry',
    days: {
      Monday: 'WFH',
      Tuesday: 'OFFICE',
      Wednesday: 'OFFICE',
      Thursday: 'OFFICE',
      Friday: 'OFFICE',
      Saturday: 'WFH',
      Sunday: 'OFF',
    },
  },
  {
    name: 'Nufaila',
    days: {
      Monday: 'OFFICE',
      Tuesday: 'OFFICE',
      Wednesday: 'OFFICE',
      Thursday: 'WFH',
      Friday: 'WFH',
      Saturday: 'OFFICE',
      Sunday: 'OFF',
    },
  },
  {
    name: 'Hiba',
    days: {
      Monday: 'OFFICE',
      Tuesday: 'WFH',
      Wednesday: 'OFFICE',
      Thursday: 'WFH',
      Friday: 'OFF',
      Saturday: 'OFFICE',
      Sunday: 'OFFICE',
    },
  },
  {
    name: 'Shifna',
    days: {
      Monday: 'OFFICE',
      Tuesday: 'WFH',
      Wednesday: 'WFH',
      Thursday: 'OFF',
      Friday: 'OFFICE',
      Saturday: 'OFFICE',
      Sunday: 'OFFICE',
    },
  },
  {
    name: 'Arishma',
    days: {
      Monday: 'WFH',
      Tuesday: 'OFFICE',
      Wednesday: 'OFFICE',
      Thursday: 'OFFICE',
      Friday: 'OFFICE',
      Saturday: 'WFH',
      Sunday: 'OFF',
    },
  },
  {
    name: 'Ahalya',
    days: {
      Monday: 'OFFICE',
      Tuesday: 'OFFICE',
      Wednesday: 'OFFICE',
      Thursday: 'WFH',
      Friday: 'WFH',
      Saturday: 'WFH',
      Sunday: 'OFF',
    },
  },
  {
    name: 'Shahana',
    days: {
      Monday: 'WFH',
      Tuesday: 'OFFICE',
      Wednesday: 'WFH',
      Thursday: 'OFFICE',
      Friday: 'OFFICE',
      Saturday: 'OFF',
      Sunday: 'WFH',
    },
  },
  {
    name: 'Farha',
    days: {
      Monday: 'OFFICE',
      Tuesday: 'OFFICE',
      Wednesday: 'WFH',
      Thursday: 'WFH',
      Friday: 'WFH',
      Saturday: 'WFH',
      Sunday: 'OFF',
    },
  },
  {
    name: 'Nafia',
    days: {
      Monday: 'WFH',
      Tuesday: 'WFH',
      Wednesday: 'WFH',
      Thursday: 'WFH',
      Friday: 'WFH',
      Saturday: 'WFH',
      Sunday: 'OFF',
    },
  },
];

export const STAFF_NAMES = TEAM_SCHEDULE.map((member) => member.name);

export function getStaffByName(name: string): StaffSchedule | undefined {
  return TEAM_SCHEDULE.find((member) => member.name === name);
}

export function getDaysByStatus(
  staff: StaffSchedule,
  status: DutyStatus,
): Weekday[] {
  return WEEKDAYS.filter((day) => staff.days[day] === status);
}

export function getSharedOfficeDays(
  first: StaffSchedule,
  second: StaffSchedule,
): Weekday[] {
  return WEEKDAYS.filter(
    (day) => first.days[day] === 'OFFICE' && second.days[day] === 'OFFICE',
  );
}

export function getStatusLabel(status: DutyStatus): string {
  switch (status) {
    case 'OFFICE':
      return 'Office Duty';
    case 'WFH':
      return 'WFH';
    case 'OFF':
      return 'Off';
  }
}

export function buildScheduleCsv(): string {
  const header = ['Employee', ...WEEKDAYS].join(',');
  const rows = TEAM_SCHEDULE.map((member) => {
    const cells = WEEKDAYS.map((day) => getStatusLabel(member.days[day]));
    return [member.name, ...cells].join(',');
  });
  return [header, ...rows].join('\n');
}
