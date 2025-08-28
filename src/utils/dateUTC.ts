interface DateUTC {
  date: Date | string;
  hours?: number;
  minutes?: number;
  seconds?: number;
  miliseconds?: number;
}

export const DateUTC = ({
  date,
  hours = 0,
  minutes = 0,
  seconds = 0,
  miliseconds = 0,
}: DateUTC) => {
  const localDate = new Date(date);

  const year = localDate.getFullYear();
  const month = localDate.getMonth();
  const day = localDate.getDate();

  const utc = Date.UTC(year, month, day, hours, minutes, seconds, miliseconds);

  return new Date(utc);
};
