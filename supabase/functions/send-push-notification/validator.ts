/**
 * validator.ts — Request Validation
 *
 * Validates the shape and content of incoming push-notification requests.
 * Ensures required fields (title, body) are present and correctly typed
 * before the request is processed further.
 */

export interface PushNotificationRequest {
  title: string;
  body: string;
  data?: Record<string, unknown>;
  targetUserIds?: string[];
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
  payload?: PushNotificationRequest;
}

/**
 * Validates the raw request body and returns a typed payload or an error.
 */
export function validateRequest(body: unknown): ValidationResult {
  if (!body || typeof body !== "object") {
    return { valid: false, error: "Request body must be a JSON object." };
  }

  const { title, body: notifBody, data, targetUserIds } =
    body as Record<string, unknown>;

  if (!title || typeof title !== "string" || title.trim().length === 0) {
    return { valid: false, error: "'title' is required and must be a non-empty string." };
  }

  if (!notifBody || typeof notifBody !== "string" || notifBody.trim().length === 0) {
    return { valid: false, error: "'body' is required and must be a non-empty string." };
  }

  if (data !== undefined && (typeof data !== "object" || Array.isArray(data))) {
    return { valid: false, error: "'data' must be a JSON object if provided." };
  }

  if (targetUserIds !== undefined) {
    if (!Array.isArray(targetUserIds)) {
      return { valid: false, error: "'targetUserIds' must be an array if provided." };
    }
    if (targetUserIds.length === 0) {
      return { valid: false, error: "'targetUserIds' must not be empty if provided." };
    }
    if (!targetUserIds.every((id: unknown) => typeof id === "string")) {
      return { valid: false, error: "Every item in 'targetUserIds' must be a string." };
    }
  }

  return {
    valid: true,
    payload: {
      title: (title as string).trim(),
      body: (notifBody as string).trim(),
      data: data as Record<string, unknown> | undefined,
      targetUserIds: targetUserIds as string[] | undefined,
    },
  };
}
