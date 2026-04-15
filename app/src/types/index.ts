// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'admin';
  subscription?: Subscription;
  xp: number;
  level: number;
  joinedAt: string;
}

export interface Subscription {
  plan: '3months' | '6months' | '12months';
  startDate: string;
  endDate: string;
  status: 'active' | 'expired' | 'cancelled';
}

// Video Types
export interface Subject {
  id: string;
  name: string;
  description: string;
  icon: string;
  chapters: Chapter[];
  progress: number;
  totalVideos: number;
  completedVideos: number;
}

export interface Chapter {
  id: string;
  subjectId: string;
  name: string;
  order: number;
  videos: Video[];
  progress: number;
}

export interface Video {
  id: string;
  chapterId: string;
  subjectId: string;
  title: string;
  description: string;
  duration: number; // in seconds
  thumbnail: string;
  videoUrl: string;
  videoType: 'upload' | 'youtube' | 'external';
  attachments: Attachment[];
  progress: VideoProgress;
  order: number;
}

export interface Attachment {
  id: string;
  name: string;
  type: 'pdf' | 'image' | 'doc';
  url: string;
  size: number;
}

export interface VideoProgress {
  watchedSeconds: number;
  completed: boolean;
  lastWatchedAt: string;
  replayCount: number;
}

// Notes and Discussion
export interface VideoNote {
  id: string;
  videoId: string;
  userId: string;
  timestamp: number;
  content: string;
  createdAt: string;
}

export interface DiscussionComment {
  id: string;
  videoId: string;
  userId: string;
  userName: string;
  content: string;
  isAdmin: boolean;
  isPinned: boolean;
  replies: DiscussionReply[];
  createdAt: string;
}

export interface DiscussionReply {
  id: string;
  commentId: string;
  userId: string;
  userName: string;
  content: string;
  isAdmin: boolean;
  createdAt: string;
}

// Gamification
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  type: 'chapter' | 'subject' | 'course';
  earnedAt?: string;
  progress: number;
  target: number;
}

export interface Certificate {
  id: string;
  userId: string;
  userName: string;
  courseName: string;
  completionDate: string;
  certificateNumber: string;
}

// Study Planner
export interface StudyPlan {
  id: string;
  userId: string;
  examDate: string;
  weeklyPlans: WeeklyPlan[];
  totalWeeks: number;
  createdAt: string;
}

export interface WeeklyPlan {
  weekNumber: number;
  subjects: string[];
  videos: string[];
  estimatedHours: number;
  completed: boolean;
}

// Student Lists
export interface StudentLists {
  favorites: string[]; // video IDs
  watchLater: string[]; // video IDs
  hardVideos: string[]; // video IDs
}

// Analytics
export interface StudentAnalytics {
  totalWatchTime: number;
  videosCompleted: number;
  videosInProgress: number;
  averageSessionLength: number;
  mostActiveSubject: string;
  streakDays: number;
  lastActivity: string;
}

// Admin Analytics
export interface AdminAnalytics {
  totalStudents: number;
  activeSubscriptions: number;
  expiredSubscriptions: number;
  subscriptionsByPlan: {
    '3months': number;
    '6months': number;
    '12months': number;
  };
  totalVideos: number;
  totalWatchTime: number;
  mostWatchedVideos: MostWatchedVideo[];
  studentActivity: StudentActivity[];
}

export interface MostWatchedVideo {
  videoId: string;
  title: string;
  watchCount: number;
  totalWatchTime: number;
}

export interface StudentActivity {
  userId: string;
  userName: string;
  email: string;
  lastActive: string;
  subscriptionStatus: string;
  progress: number;
}

// Pricing Plans
export interface PricingPlan {
  id: string;
  name: string;
  duration: number; // in months
  price: number;
  originalPrice: number;
  features: string[];
  popular: boolean;
}
