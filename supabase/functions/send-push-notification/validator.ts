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