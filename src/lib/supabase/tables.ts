export const TABLE_PREFIX = "apxf1_";

export const TABLES = {
  profiles: `${TABLE_PREFIX}profiles`,
  comments: `${TABLE_PREFIX}comments`,
  commentLikes: `${TABLE_PREFIX}comment_likes`,
  chatMessages: `${TABLE_PREFIX}chat_messages`,
  chatTopics: `${TABLE_PREFIX}chat_topics`,
  chatActivity: `${TABLE_PREFIX}chat_activity`,
  notifications: `${TABLE_PREFIX}notifications`,
  newsReactions: `${TABLE_PREFIX}news_reactions`,
  pollVotes: `${TABLE_PREFIX}poll_votes`,
  raceOverrides: `${TABLE_PREFIX}race_overrides`,
} as const;

export const PROFILE_RELATION = TABLES.profiles;
