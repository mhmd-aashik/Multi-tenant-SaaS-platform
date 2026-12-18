import { NextRequest, NextResponse } from "next/server";

import { serverApi, ACCESS_TOKEN_COOKIE } from "@/lib/server/api";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { data } = await serverApi.post("/auth/login", body);

    // Never expose the access token to browser JavaScript.
    const response = NextResponse.json({
      user: data.user,
    });

    response.cookies.set(ACCESS_TOKEN_COOKIE, data.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 900,
    });

    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";

    console.error("[LOGIN ERROR]", message);

    return NextResponse.json({ message }, { status: 500 });
  }
}
