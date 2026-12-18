import { NextResponse } from "next/server";
import { ACCESS_TOKEN_COOKIE } from "@/lib/server/api";

export async function POST() {
  const response = NextResponse.json({
    message: "Logged out successfully",
  });

  response.cookies.delete(ACCESS_TOKEN_COOKIE);

  return response;
}
