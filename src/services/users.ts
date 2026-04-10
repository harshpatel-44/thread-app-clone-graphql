import { createHmac, randomBytes } from "node:crypto";
import { prisma } from "../lib/db.js";
import jwt from "jsonwebtoken";

export interface createUserPayload {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
}

export interface userLoginTypes {
  email: string;
  password: string;
}
const jwtKey = "thisissectretkey";

export class UserServices {
  private static generatePasshash(salt: string, password: string) {
    return createHmac("sha256", salt).update(password).digest("hex");
  }

  private static getUserById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  }

  public static async createUser(payload: createUserPayload) {
    const { firstName, lastName, email, password } = payload;
    const salt = randomBytes(16).toString("hex");
    const hashedPassword = this.generatePasshash(salt, password);
    const dbRes = await prisma.user.create({
      data: { firstName, lastName, email, password: hashedPassword, salt },
    });

    return dbRes;
  }

  public static async getUserToken({ email, password }: userLoginTypes) {
    const user = await prisma.user.findUnique({ where: { email: email } });

    if (!user) throw Error("User does not exist");

    const hashedPassword = this.generatePasshash(user.salt, password);

    if (hashedPassword !== user.password) throw Error("Password is incorrect");

    const token = jwt.sign({ email: user.email, id: user.id }, jwtKey);

    return token;
  }

  public static decodeToken(token: string) {
    return jwt.verify(token, jwtKey);
  }

  public static getUserDetails(id: string) {
    const user = this.getUserById(id);
    return user;
  }
}
