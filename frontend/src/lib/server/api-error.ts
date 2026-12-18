import "server-only";

import axios from "axios";
import { NextResponse } from "next/server";

export function handleApiError(error: unknown) {
  if (axios.isAxiosError(error)) {
    return NextResponse.json(
      {
        message: error.response?.data?.message ?? "Backend request failed",
      },
      {
        status: error.response?.status ?? 502,
      },
    );
  }

  return NextResponse.json(
    { message: "Internal server error" },
    { status: 500 },
  );
}
