import "server-only";

import axios from "axios";

export type ActionResult<T> =
  | { success: true; data: T }
  | { success: false; message: string; status: number };

export function actionError(error: unknown): ActionResult<never> {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;

    return {
      success: false,
      message: Array.isArray(message)
        ? message.join(", ")
        : typeof message === "string"
          ? message
          : "Request failed",
      status: error.response?.status ?? 502,
    };
  }

  return {
    success: false,
    message: "Internal server error",
    status: 500,
  };
}
