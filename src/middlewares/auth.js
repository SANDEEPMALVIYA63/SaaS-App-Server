import { requireAuth } from "@clerk/express";

const isAuthenticated = requireAuth();

export default isAuthenticated;
