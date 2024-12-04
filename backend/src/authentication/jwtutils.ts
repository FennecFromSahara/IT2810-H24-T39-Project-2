import { sign, verify } from 'jsonwebtoken';
import process from 'process';

/**
 * Create an access token
 * @param userid The user id
 * @returns The access token
 */
export const createAccessToken = (userid: string) => {
  return sign({ userid }, process.env.JWT_SECRET!, {
    expiresIn: '45m',
  });
};

/**
 * Validate the access token
 * @param token The token to validate
 * @returns The decoded token
 * @throws If the token is invalid
 */
export const validateAccessToken = (token: string) => {
  try {
    return verify(token, process.env.JWT_SECRET!);
  } catch (err) {
    console.error(err);
    throw new Error('Invalid access token');
  }
};
