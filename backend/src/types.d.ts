import { IAuthUser } from './auth/interfaces/auth-user.interface';

declare global {
  namespace Express {
    interface Request {
      user: IAuthUser;
    }
  }

  // eslint-disable-next-line no-var
  var rootPath: string;
}
