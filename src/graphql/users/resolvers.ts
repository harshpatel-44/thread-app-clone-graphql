import {
  UserServices,
  type createUserPayload,
  type userLoginTypes,
} from "../../services/users.js";

const queries = {
  loginUser: async (_: any, { email, password }: userLoginTypes) => {
    const res = await UserServices.getUserToken({ email, password });
    return res;
  },
  getLoggedInUserDetails: (_: any, __: any, context: any) => {
    if (!context || !context.user) {
      throw Error("User is not valid/unauthenticated");
    }
    const user = UserServices.getUserDetails(context?.user?.id || "");
    if (!user) throw Error("user not found");

    return user;
  },
};
const mutation = {
  createUser: async (_: any, payload: createUserPayload) => {
    const res = await UserServices.createUser(payload);

    return res.id;
  },
};

export const resolvers = { mutation, queries };
