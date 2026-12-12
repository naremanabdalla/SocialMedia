import {
  sign,
  verify,
  type JwtPayload,
  type Secret,
  type SignOptions,
} from "jsonwebtoken";
import type { HUserDocument } from "../../DB/Models/user.model.js";
import { RoleEnum } from "../emuns/user.emun.js";
import { env } from "../../config/config.service.js";
import type { NextFunction } from "express";

export enum TokenTypeEnum {
  ACCESS = "access",
  REFRESH = "refresh",
}
export interface ITokenPayload extends JwtPayload {
  _id: string;
  role: RoleEnum;
}

export const generateToken = ({
  payload,
  secret,
  options,
}: {
  payload: object;
  secret: Secret;
  options: SignOptions;
}) => {
  return sign(payload, secret, options);
};

export const verifyTokens = ({
  token,
  secretKey,
}: {
  token: string;
  secretKey: Secret;
}) => {
  return verify(token, secretKey);
};

export const getSignature = ({ signatureLevel = SignatureEnum.User }) => {
  let signature = { accessSignature: undefined, refreshSignature: undefined };

  switch (signatureLevel) {
    case SignatureEnum.Admin:
      signature.accessSignature = ACCESS_TOKEN_ADMIN_SECRET;
      signature.refreshSignature = REFRESH_TOKEN_ADMIN_SECRET;
      break;

    case SignatureEnum.User:
      signature.accessSignature = ACCESS_TOKEN_USER_SECRET;
      signature.refreshSignature = REFRESH_TOKEN_USER_SECRET;
      break;
    default:
      signature.accessSignature = ACCESS_TOKEN_USER_SECRET;
      signature.refreshSignature = REFRESH_TOKEN_USER_SECRET;
      break;
  }
  return signature;
};

export const createLoginCredentials = (
  user: HUserDocument,
): { accessToken: string; refreshToken: string } => {
  const isAdmin = user.role === RoleEnum.ADMIN;
  const accessSecret = isAdmin
    ? env.ACCESS_ADMIN_SIGNATURE
    : env.ACCESS_USER_SIGNATURE;
  const refreshSecret = isAdmin
    ? env.REFRESH_ADMIN_SIGNATURE
    : env.REFRESH_USER_SIGNATURE;
  const accessToken = generateToken({
    payload: { _id: user._id },
    secret: accessSecret,
    options: { expiresIn: env.ACCESS_TOKEN_EXPIRES_IN },
  });
  const refreshToken = generateToken({
    payload: { _id: user._id },
    secret: refreshSecret,
    options: { expiresIn: env.REFRESH_TOKEN_EXPIRES_IN },
  });
  return { accessToken, refreshToken };
};


export const decodedToken = async ({
  authorization,
  tokenType = tokenTypeEnum.Access,
}) => {
  const [Bearer, token] = authorization.split(" ") || [];

  let signature = await getSignature({
    signatureLevel:
      Bearer === "ADMIN"
        ? SignatureEnum.Admin
        : Bearer === "USER"
          ? SignatureEnum.User
          : new Error("Invalid Signature"),
  });

  const decoded = verifyTokens({
    token,
    secretKey:
      tokenType == tokenTypeEnum.Access
        ? signature.accessSignature
        : signature.refreshSignature,
  });

  const isRevoked = await get({
    key: revokeTokenKey({ userId: decoded.id, jti: decoded.jti }),
  });
  if (isRevoked) throw UnauthorizedException({ message: "Token is revoke" });

  const user = await findById({ model: UserModel, id: decoded.id });
  if (!user) throw NotFoundException("user Not Found");

  if ((user.changeCredentialsTime?.getTime() || 0) > decoded.iat * 1000)
    throw UnauthorizedException({
      message: "Token is Expires you need to login again",
    });
  return { user, decoded };
};

export const authantication = ({ tokenType = TokenTypeEnum.ACCESS }:{tokenType:TokenTypeEnum}) => {
  return async (req:Request, res:Response, next:NextFunction) => {
    const { user, decoded } = await decodedToken({
      authorization: req.headers.authorization,
      tokenType,
    });
    // req={...req,user}
    req.user = user;
    req.decoded = decoded;
    return next();
  };
};

