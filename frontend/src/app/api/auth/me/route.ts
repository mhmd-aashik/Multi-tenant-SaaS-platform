import { NextResponse } from "next/server";

import { serverApi, getAuthHeaders } from "@/lib/server/api";

import { handleApiError } from "@/lib/server/api-error";

export async function GET() {
  try {
    const { data } = await serverApi.get("/auth/me", {
      headers: await getAuthHeaders(),
    });

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
