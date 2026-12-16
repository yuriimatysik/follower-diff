/**
 * Shared constants across Service Worker, Side Panel, and shared utilities.
 */

export const APP_VERSION = '1.0.0';
export const DB_NAME = 'XTrackerDB';
export const DB_VERSION = 2;
export const MAX_APP_LOGS = 600;

export const USERNAME_REGEX = /^[a-zA-Z0-9_]{1,15}$/;

export const SCAN_SCOPES = Object.freeze({
  followers: {
    id: 'followers',
    path: 'followers',
    label: 'Followers',
    opNames: ['Followers', '1.1/followers/list']
  },
  verified_followers: {
    id: 'verified_followers',
    path: 'verified_followers',
    label: 'Verified Followers',
    opNames: ['BlueVerifiedFollowers']
  },
  followers_you_follow: {
    id: 'followers_you_follow',
    path: 'followers_you_follow',
    label: 'Followers You Know',
    opNames: ['FollowersYouKnow']
  },
  following: {
    id: 'following',
    path: 'following',
    label: 'Following',
    opNames: ['Following', '1.1/friends/list', '1.1/friends/following/list']
  }
});

export const RELATIONSHIP_EVENT_TYPES = Object.freeze([
  'followed',
  'refollowed',
  'unfollowed',
  'reunfollowed',
  'renamed',
  'suspended',
  'deactivated',
  'you_followed',
  'you_unfollowed'
]);

export const RESERVED_X_PATHS = new Set([
  'i',
  'home',
  'search',
  'hashtag',
  'explore',
  'notifications',
  'messages',
  'settings',
  'compose',
  'login',
  'signup',
  'logout',
  'tos',
  'privacy',
  'about',
  'intent',
  'share',
  'account',
  'topics',
  'lists',
  'bookmarks',
  'communities',
  'grok',
  'jobs',
  'spaces',
  'articles',
  'premium',
  'verified',
  'downloads',
  'help',
  'ads',
  'analytics',
  'directory'
]);

export const SCAN_WATCHDOG_ALARM = 'scanWatchdog';

export const SCAN_WATCHDOG_STALE_MS = 95 * 1000;

export const DEFAULT_PRE_SAVE_FILTERS = Object.freeze({
  verifiedMode: 'all', // 'all' | 'verified_only' | 'blue_only' | 'non_verified'
  excludeDefaultAvatar: false,
  minFollowers: 0,
  excludeBioKeywords: []
});

export const DEFAULT_SETTINGS = Object.freeze({
  theme: 'system', // 'system' | 'dark' | 'light'
  notificationsEnabled: true,
  inPageBadgeEnabled: false,
  preSaveFilters: DEFAULT_PRE_SAVE_FILTERS
});

export const STORAGE_KEYS = Object.freeze({
  currentUser: 'currentUser',
  settings: 'xTrackerSettings',
  scanStatus: 'scanStatus',
  scanState: 'scanLiveState',
  lastDbMutationAt: 'lastDbMutationAt',
  lastLogMutationAt: 'lastLogMutationAt',
  lastError: 'lastError',
  legacyMigrated: 'legacyMigratedV3'
});

export const SESSION_KEYS = Object.freeze({
  activeScan: 'activeScanSession'
});
