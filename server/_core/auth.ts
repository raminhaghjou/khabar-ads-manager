import bcrypt from "bcryptjs";
import { SignJWT } from "jose";
import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import type { Request, Response } from "express";
import * as db from "../db";
import { getSessionCookieOptions } from "./cookies";
import { ENV } from "./env";

/**
 * Hash password using bcrypt
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

/**
 * Verify password against hash
 */
export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/**
 * Create JWT session token
 */
export async function createSessionToken(userId: number, username: string): Promise<string> {
  const secret = new TextEncoder().encode(ENV.cookieSecret);
  
  const token = await new SignJWT({ userId, username })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + ONE_YEAR_MS / 1000)
    .sign(secret);

  return token;
}

/**
 * Verify and decode JWT session token
 */
export async function verifySessionToken(token: string): Promise<{ userId: number; username: string } | null> {
  try {
    const secret = new TextEncoder().encode(ENV.cookieSecret);
    const { jwtVerify } = await import("jose");
    
    const { payload } = await jwtVerify(token, secret);
    
    if (typeof payload.userId === "number" && typeof payload.username === "string") {
      return {
        userId: payload.userId,
        username: payload.username,
      };
    }
    
    return null;
  } catch (error) {
    return null;
  }
}

/**
 * Authenticate user from request cookie
 */
export async function authenticateRequest(req: Request) {
  const cookie = req.cookies[COOKIE_NAME];
  
  if (!cookie) {
    return null;
  }

  const session = await verifySessionToken(cookie);
  if (!session) {
    return null;
  }

  const user = await db.getUserById(session.userId);
  if (!user) {
    return null;
  }

  return user;
}

/**
 * Login user and set session cookie
 */
export async function loginUser(
  username: string,
  password: string,
  res: Response
): Promise<{ success: boolean; user?: any; error?: string }> {
  const user = await db.getUserByUsername(username);
  
  if (!user) {
    return { success: false, error: "نام کاربری یا رمز عبور اشتباه است" };
  }

  const isValid = await verifyPassword(password, user.password);
  
  if (!isValid) {
    return { success: false, error: "نام کاربری یا رمز عبور اشتباه است" };
  }

  // Update last signed in
  await db.updateUserLastSignedIn(user.id);

  // Create session token
  const token = await createSessionToken(user.id, user.username);

  // Set cookie
  const cookieOptions = getSessionCookieOptions(res.req);
  res.cookie(COOKIE_NAME, token, { ...cookieOptions, maxAge: ONE_YEAR_MS });

  // Return user without password
  const { password: _, ...userWithoutPassword } = user;
  
  return { success: true, user: userWithoutPassword };
}

