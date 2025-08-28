import jwt from "jsonwebtoken";
import { envConfig } from "../../config";
import { JWTPayload } from "./interface";

interface GenerateTokenParams {
  payload: JWTPayload;
  type: "access_token" | "refresh_token";
  expired: number;
  secretKey: string;
}

export const generateAccessToken = (payload: JWTPayload) => {
  const minutes = envConfig.jwt.accessTokenExpired;
  const expiredSeconds = minutes * 60;

  const expired = Math.floor(Date.now() / 1000) + expiredSeconds;

  return generateToken({
    payload,
    type: "access_token",
    expired,
    secretKey: envConfig.jwt.accessToken,
  });
};

export const generateRefreshToken = (
  payload: JWTPayload,
  expiredDays: number
) => {
  const expiredSeconds = expiredDays * 24 * 60 * 60;
  const expired = Math.floor(Date.now() / 1000) + expiredSeconds;

  return generateToken({
    payload,
    type: "refresh_token",
    expired,
    secretKey: envConfig.jwt.refreshToken,
  });
};

export const generateToken = ({
  payload,
  expired,
  secretKey,
}: GenerateTokenParams) => {
  const iat = Math.floor(Date.now() / 1000);
  const exp = iat + expired;

  return jwt.sign({ ...payload, iat, exp }, secretKey);
};
