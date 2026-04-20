/**
 * Shape of the database row modified by the webhook
 */
export interface WebhookRecord {
  id: string;
  post_id: string;
  user_id?: string | null;
  content?: string; // injected when the table is 'comments'
}
