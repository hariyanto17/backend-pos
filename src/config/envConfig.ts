import dotenv from "dotenv";

dotenv.config();

export const envConfig = {
  port: Number(process.env.PORT) || 3000,
  jwt: {
    accessToken: process.env.ACCESS_TOKEN ?? "Rahasia123",
    refreshToken: process.env.REFRESH_TOKEN ?? "INIjugarahasia",
    accessTokenExpired: Number(process.env.ACCESS_TOKEN_EXPIRY) ?? 10,
    refreshTokenExpired: Number(process.env.REFRESH_TOKEN_EXPIRY) ?? 1,
  },
  midtrans: {
    serverKey: process.env.MIDTRANS_SERVER_KEY || "serverKey",
    clientKey: process.env.MIDTRANS_CLIENT_KEY || "clientKey",
    isProduction: process.env.MIDTRANS_IS_PRODUCTION || "false",
  },
};
