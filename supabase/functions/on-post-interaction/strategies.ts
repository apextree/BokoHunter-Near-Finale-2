/**
 * Shape of the database row modified by the webhook
 */
export interface WebhookRecord {
  id: string;
  post_id: string;
  user_id?: string | null;
  content?: string; // injected when the table is 'comments'
}

/**
 * By using this interface, we can add new interaction types (shares, saved)
 * without modifying the existing switch/if logic in the orchestrator.
 */
export interface InteractionStrategy {
  handles(tableName: string): boolean;
  buildNotification(record: WebhookRecord): { title: string; body: string };
}

/**
 * Strategy for the 'likes' table
 */
export class LikeStrategy implements InteractionStrategy {
  handles(tableName: string): boolean {
    return tableName.toLowerCase() === "likes";
  }

  buildNotification(record: WebhookRecord): { title: string; body: string } {
    return {
      title: "Someone liked your post!",
      body: "Another student showed some love on your campus discovery.",
    };
  }
}

/**
 * Strategy for the 'comments' table
 */
export class CommentStrategy implements InteractionStrategy {
  handles(tableName: string): boolean {
    return tableName.toLowerCase() === "comments";
  }

  buildNotification(record: WebhookRecord): { title: string; body: string } {
    const snippet = record.content ? `"${record.content}"` : "Tap to read what they said.";
    return {
      title: "New comment on your post!",
      body: `Someone commented: ${snippet}`,
    };
  }
}

