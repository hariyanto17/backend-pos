import winston from "winston";
import DailyRotateFile from "winston-daily-rotate-file";

export const logger = winston.createLogger({
  level: "error",
  transports: [
    new winston.transports.Console(),
    new DailyRotateFile({
      filename: "app-%DATE%.log",
      datePattern: "DD-MM-YYYY",
      zippedArchive: true,
      maxSize: "20m",
      maxFiles: "14d",
      dirname: "logs",
    }),
  ],
});
