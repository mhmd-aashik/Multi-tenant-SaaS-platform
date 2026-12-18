import { NextRequest, NextResponse } from "next/server";

import { serverApi } from "@/lib/server/api";
import { handleApiError } from "@/lib/server/api-error";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { data } = await serverApi.post("/auth/register", body);

    return NextResponse.json(data, {
      status: 201,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
