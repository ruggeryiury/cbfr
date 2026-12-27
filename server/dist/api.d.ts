import { UserLoginBody } from "./schemas/users/userLogin.schemas.js";
import { UserRegisterBody } from "./schemas/users/userRegister.schemas.js";
import "./schemas.js";
export declare const serverAxios: import("axios").AxiosInstance;
export declare const serverAPI: {
  readonly users: {
    readonly login: (body: UserLoginBody) => Promise<import("axios").AxiosResponse<{
      statusCode: number;
      statusName: string;
      code: string;
      message: string;
      data: {
        token: string;
      };
    }, any, {}, any>>;
    readonly register: (body: UserRegisterBody) => Promise<import("axios").AxiosResponse<{
      statusCode: number;
      statusName: string;
      code: string;
      message: string;
    }, any, {}, any>>;
  };
};