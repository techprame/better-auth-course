import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: `http://localhost:${process.env.NEXT_PUBLIC_PORT}`,
});

export const { signIn, signUp, signOut, useSession } = authClient;
