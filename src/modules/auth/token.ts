import jwt from "jsonwebtoken";
import { envConfig } from "../../config";
import { JWTPayload, RefreshTokenPayload } from "../../utils";

interface GenerateAccessToken {
  type: "access_token";
  payload: JWTPayload;
  expired: number;
  secretKey: string;
}

interface GenerateRefreshToken {
  type: "refresh_token";
  payload: RefreshTokenPayload;
  expired: number;
  secretKey: string;
}

type GenerateTokenParams = GenerateAccessToken | GenerateRefreshToken;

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

export const generateRefreshToken = (payload: RefreshTokenPayload) => {
  const expiredSeconds = envConfig.jwt.refreshTokenExpired * 24 * 60 * 60;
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
