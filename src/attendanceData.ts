export type AttendanceData = {
  date: Date;
  attendees: number;
};

export const attendanceData = [
  { date: new Date("2025-07-13"), attendees: 587 },
  { date: new Date("2025-07-14"), attendees: 125 },
  { date: new Date("2025-07-15"), attendees: 540 },
  { date: new Date("2025-07-16"), attendees: 579 },
  { date: new Date("2025-07-17"), attendees: 572 },
  { date: new Date("2025-07-18"), attendees: 584 },
  { date: new Date("2025-07-19"), attendees: 265 },
  { date: new Date("2025-07-20"), attendees: 516 },
  { date: new Date("2025-07-21"), attendees: 298 },
  { date: new Date("2025-07-22"), attendees: 562 },
  { date: new Date("2025-07-23"), attendees: 543 },
  { date: new Date("2025-07-24"), attendees: 583 },
  { date: new Date("2025-07-25"), attendees: 398 },
  { date: new Date("2025-07-26"), attendees: 577 },
  { date: new Date("2025-07-27"), attendees: 538 },
  { date: new Date("2025-07-27"), attendees: 492 },
] satisfies AttendanceData[];
