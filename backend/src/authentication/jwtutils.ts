import { sign, verify } from 'jsonwebtoken';
import process from 'process';

export const createAccessToken = (userid: string) => {
  return sign({ userid }, process.env.JWT_SECRET!, {
    expiresIn: '45m',
  });
};

export const validateAccessToken = (token: string) => {
  try {
    return verify(token, process.env.JWT_SECRET!);
  } catch (err) {
    console.error(err);
    throw new Error('Invalid access token');
  }
};
