export type Step =
  | "invitation"
  | "rejection"
  | "activity"
  | "preference"
  | "date"
  | "time"
  | "location"
  | "summary"
  | "confirmed";

export type ActivityId =
  | "cafe"
  | "restaurant"
  | "cinema"
  | "park"
  | "bowling"
  | "arcade"
  | "cool";

export interface InvitationData {
  accepted: boolean;
  activity: ActivityId | null;
  activityLabel: string | null;
  preference: string | null;
  preferenceLabel: string | null;
  date: string | null;
  dateLabel: string | null;
  time: string | null;
  timeLabel: string | null;
  location: string | null;
  locationLabel: string | null;
}

export interface ActivityOption {
  id: ActivityId;
  emoji: string;
  label: string;
}

export interface PreferenceOption {
  id: string;
  emoji: string;
  label: string;
}

export interface ActivityPreferenceConfig {
  question: string;
  options: PreferenceOption[];
}
