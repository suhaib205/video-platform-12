import React, { createContext, useContext, useState } from 'react';
import type { 
  Subject, Video, VideoNote, DiscussionComment, 
  Badge, Certificate, StudyPlan, StudentLists, 
  StudentAnalytics, AdminAnalytics, PricingPlan 
} from '@/types';

interface DataContextType {
  subjects: Subject[];
  videos: Video[];
  notes: VideoNote[];
  discussions: DiscussionComment[];
  badges: Badge[];
  certificates: Certificate[];
  studyPlan: StudyPlan | null;
  studentLists: StudentLists;
  analytics: StudentAnalytics;
  adminAnalytics: AdminAnalytics;
  pricingPlans: PricingPlan[];
  
  // Actions
  updateVideoProgress: (videoId: string, progress: { watchedSeconds: number; completed: boolean }) => void;
  addNote: (videoId: string, timestamp: number, content: string) => void;
  deleteNote: (noteId: string) => void;
  addComment: (videoId: string, content: string) => void;
  addReply: (commentId: string, content: string) => void;
  toggleFavorite: (videoId: string) => void;
  toggleWatchLater: (videoId: string) => void;
  toggleHardVideo: (videoId: string) => void;
  createStudyPlan: (examDate: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Mock Data
const MOCK_SUBJECTS: Subject[] = [
  {
    id: '1',
    name: 'أساسيات التمريض',
    description: 'مبادئ التمريض الأساسية بما في ذلك سلامة المرضى، ومكافحة العدوى، والمهارات السريرية الأساسية',
    icon: 'Stethoscope',
    progress: 75,
    totalVideos: 12,
    completedVideos: 9,
    chapters: [
      {
        id: 'c1',
        subjectId: '1',
        name: 'الفصل 1: مقدمة في التمريض',
        order: 1,
        progress: 100,
        videos: [
          {
            id: 'v1',
            chapterId: 'c1',
            subjectId: '1',
            title: 'الدرس 1: تعريف التمريض وأخلاقيات المهنة',
            description: 'مقدمة شاملة عن مهنة التمريض والمبادئ الأخلاقية',
            duration: 1800,
            thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
            videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            videoType: 'youtube',
            attachments: [
              { id: 'a1', name: 'ملخص الدرس.pdf', type: 'pdf', url: '#', size: 2500000 },
              { id: 'a2', name: 'صور توضيحية.jpg', type: 'image', url: '#', size: 1200000 },
            ],
            progress: { watchedSeconds: 1800, completed: true, lastWatchedAt: '2024-03-15', replayCount: 2 },
            order: 1,
          },
          {
            id: 'v2',
            chapterId: 'c1',
            subjectId: '1',
            title: 'الدرس 2: التواصل المهني في التمريض',
            description: 'مهارات التواصل الفعال مع المرضى والفريق الطبي',
            duration: 2400,
            thumbnail: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800',
            videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            videoType: 'youtube',
            attachments: [{ id: 'a3', name: 'دليل التواصل.pdf', type: 'pdf', url: '#', size: 1800000 }],
            progress: { watchedSeconds: 2400, completed: true, lastWatchedAt: '2024-03-16', replayCount: 1 },
            order: 2,
          },
        ],
      },
      {
        id: 'c2',
        subjectId: '1',
        name: 'الفصل 2: سلامة المرضى',
        order: 2,
        progress: 50,
        videos: [
          {
            id: 'v3',
            chapterId: 'c2',
            subjectId: '1',
            title: 'الدرس 3: مكافحة العدوى',
            description: 'إجراءات مكافحة العدوى في البيئة الطبية',
            duration: 2100,
            thumbnail: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=800',
            videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            videoType: 'youtube',
            attachments: [{ id: 'a4', name: 'بروتوكولات العدوى.pdf', type: 'pdf', url: '#', size: 3200000 }],
            progress: { watchedSeconds: 1050, completed: false, lastWatchedAt: '2024-03-18', replayCount: 0 },
            order: 1,
          },
        ],
      },
    ],
  },
  {
    id: '2',
    name: 'التمريض الباطني الجراحي',
    description: 'أسئلة تمريض صحة البالغين التي تغطي الأمراض الشائعة والإدارة السريرية والتدخلات التمريضية',
    icon: 'Heart',
    progress: 45,
    totalVideos: 18,
    completedVideos: 8,
    chapters: [
      {
        id: 'c3',
        subjectId: '2',
        name: 'الفصل 1: الجهاز القلبي الوعائي',
        order: 1,
        progress: 60,
        videos: [
          {
            id: 'v4',
            chapterId: 'c3',
            subjectId: '2',
            title: 'الدرس 1: تقييم القلب',
            description: 'أساسيات تقييم حالة القلب والدورة الدموية',
            duration: 2700,
            thumbnail: 'https://images.unsplash.com/photo-1628348070889-cb656235b4eb?w=800',
            videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            videoType: 'youtube',
            attachments: [{ id: 'a5', name: 'تقييم القلب.pdf', type: 'pdf', url: '#', size: 4100000 }],
            progress: { watchedSeconds: 2700, completed: true, lastWatchedAt: '2024-03-20', replayCount: 3 },
            order: 1,
          },
        ],
      },
    ],
  },
  {
    id: '3',
    name: 'علم الأدوية',
    description: 'سلامة الأدوية، وتصنيفاتها، والآثار الجانبية، ومبادئ الجرعات ومسؤوليات التمريض',
    icon: 'Pill',
    progress: 30,
    totalVideos: 15,
    completedVideos: 4,
    chapters: [],
  },
  {
    id: '4',
    name: 'تمريض الأمومة',
    description: 'مفاهيم تمريض الحمل والمخاض والولادة ورعاية ما بعد الولادة',
    icon: 'Baby',
    progress: 0,
    totalVideos: 10,
    completedVideos: 0,
    chapters: [],
  },
  {
    id: '5',
    name: 'تمريض الأطفال',
    description: 'تمريض صحة الطفل، والنمو والتطور، ورعاية التمريض للأطفال',
    icon: 'Users',
    progress: 65,
    totalVideos: 14,
    completedVideos: 9,
    chapters: [],
  },
  {
    id: '6',
    name: 'التمريض النفسي',
    description: 'اضطرابات الصحة النفسية، والتواصل العلاجي، ورعاية التمريض النفسي',
    icon: 'Brain',
    progress: 0,
    totalVideos: 12,
    completedVideos: 0,
    chapters: [],
  },
];

const MOCK_BADGES: Badge[] = [
  {
    id: 'b1',
    name: 'تمريض الأطفال - مكتمل',
    description: 'أكملت جميع دروس تمريض الأطفال',
    icon: 'Award',
    type: 'subject',
    earnedAt: '2024-03-10',
    progress: 100,
    target: 100,
  },
  {
    id: 'b2',
    name: 'أساسيات التمريض - مكتمل',
    description: 'أكملت جميع دروس أساسيات التمريض',
    icon: 'Award',
    type: 'subject',
    earnedAt: '2024-03-15',
    progress: 100,
    target: 100,
  },
  {
    id: 'b3',
    name: 'علم الأدوية',
    description: 'أكمل 80% من دروس علم الأدوية',
    icon: 'Award',
    type: 'subject',
    progress: 80,
    target: 100,
  },
];

const MOCK_STUDY_PLAN: StudyPlan = {
  id: 'sp1',
  userId: '1',
  examDate: '2024-06-15',
  totalWeeks: 12,
  createdAt: '2024-03-01',
  weeklyPlans: [
    { weekNumber: 1, subjects: ['1'], videos: ['v1', 'v2'], estimatedHours: 5, completed: true },
    { weekNumber: 2, subjects: ['1'], videos: ['v3'], estimatedHours: 4, completed: false },
    { weekNumber: 3, subjects: ['2'], videos: ['v4'], estimatedHours: 6, completed: false },
  ],
};

const MOCK_ANALYTICS: StudentAnalytics = {
  totalWatchTime: 32400,
  videosCompleted: 21,
  videosInProgress: 7,
  averageSessionLength: 45,
  mostActiveSubject: 'علم الأدوية',
  streakDays: 5,
  lastActivity: '2024-03-20',
};

const MOCK_ADMIN_ANALYTICS: AdminAnalytics = {
  totalStudents: 1250,
  activeSubscriptions: 980,
  expiredSubscriptions: 270,
  subscriptionsByPlan: {
    '3months': 420,
    '6months': 380,
    '12months': 180,
  },
  totalVideos: 81,
  totalWatchTime: 4520000,
  mostWatchedVideos: [
    { videoId: 'v1', title: 'تعريف التمريض وأخلاقيات المهنة', watchCount: 850, totalWatchTime: 1530000 },
    { videoId: 'v4', title: 'تقييم القلب', watchCount: 720, totalWatchTime: 1944000 },
  ],
  studentActivity: [
    { userId: '1', userName: 'Sohaib', email: 'sohaib2005200555@gmail.com', lastActive: '2024-03-20', subscriptionStatus: 'active', progress: 65 },
  ],
};

const PRICING_PLANS: PricingPlan[] = [
  {
    id: '3months',
    name: '3 أشهر',
    duration: 3,
    price: 149,
    originalPrice: 229,
    features: [
      'وصول كامل إلى جميع المواد',
      '+80 فيديو تدريبي',
      'شروحات تفصيلية',
      'تدريب حسب الفصول',
    ],
    popular: false,
  },
  {
    id: '6months',
    name: '6 أشهر',
    duration: 6,
    price: 249,
    originalPrice: 349,
    features: [
      'وصول كامل إلى جميع المواد',
      '+80 فيديو تدريبي',
      'شروحات تفصيلية',
      'متابعة التقدم الدراسي',
    ],
    popular: true,
  },
  {
    id: '12months',
    name: '12 شهر',
    duration: 12,
    price: 369,
    originalPrice: 499,
    features: [
      'وصول كامل إلى جميع المواد',
      '+80 فيديو تدريبي',
      'شروحات تفصيلية',
      'متابعة تقدم كاملة',
    ],
    popular: false,
  },
];

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [subjects, setSubjects] = useState<Subject[]>(MOCK_SUBJECTS);
  const [notes, setNotes] = useState<VideoNote[]>([]);
  const [discussions, setDiscussions] = useState<DiscussionComment[]>([]);
  const [badges] = useState<Badge[]>(MOCK_BADGES);
  const [certificates] = useState<Certificate[]>([]);
  const [studyPlan] = useState<StudyPlan | null>(MOCK_STUDY_PLAN);
  const [studentLists, setStudentLists] = useState<StudentLists>({
    favorites: [],
    watchLater: [],
    hardVideos: [],
  });
  const [analytics] = useState<StudentAnalytics>(MOCK_ANALYTICS);
  const [adminAnalytics] = useState<AdminAnalytics>(MOCK_ADMIN_ANALYTICS);
  const [pricingPlans] = useState<PricingPlan[]>(PRICING_PLANS);

  const videos = subjects.flatMap(s => s.chapters.flatMap(c => c.videos));

  const updateVideoProgress = (videoId: string, progress: { watchedSeconds: number; completed: boolean }) => {
    setSubjects(prev => prev.map(subject => ({
      ...subject,
      chapters: subject.chapters.map(chapter => ({
        ...chapter,
        videos: chapter.videos.map(video => 
          video.id === videoId 
            ? { 
                ...video, 
                progress: { 
                  ...video.progress, 
                  ...progress,
                  lastWatchedAt: new Date().toISOString(),
                  replayCount: progress.completed ? video.progress.replayCount + 1 : video.progress.replayCount,
                } 
              }
            : video
        ),
      })),
    })));
  };

  const addNote = (videoId: string, timestamp: number, content: string) => {
    const newNote: VideoNote = {
      id: Date.now().toString(),
      videoId,
      userId: '1',
      timestamp,
      content,
      createdAt: new Date().toISOString(),
    };
    setNotes(prev => [...prev, newNote]);
  };

  const deleteNote = (noteId: string) => {
    setNotes(prev => prev.filter(n => n.id !== noteId));
  };

  const addComment = (videoId: string, content: string) => {
    const newComment: DiscussionComment = {
      id: Date.now().toString(),
      videoId,
      userId: '1',
      userName: 'Sohaib',
      content,
      isAdmin: false,
      isPinned: false,
      replies: [],
      createdAt: new Date().toISOString(),
    };
    setDiscussions(prev => [...prev, newComment]);
  };

  const addReply = (commentId: string, content: string) => {
    const newReply = {
      id: Date.now().toString(),
      commentId,
      userId: '1',
      userName: 'Sohaib',
      content,
      isAdmin: false,
      createdAt: new Date().toISOString(),
    };
    setDiscussions(prev => prev.map(c => 
      c.id === commentId 
        ? { ...c, replies: [...c.replies, newReply] }
        : c
    ));
  };

  const toggleFavorite = (videoId: string) => {
    setStudentLists(prev => ({
      ...prev,
      favorites: prev.favorites.includes(videoId)
        ? prev.favorites.filter(id => id !== videoId)
        : [...prev.favorites, videoId],
    }));
  };

  const toggleWatchLater = (videoId: string) => {
    setStudentLists(prev => ({
      ...prev,
      watchLater: prev.watchLater.includes(videoId)
        ? prev.watchLater.filter(id => id !== videoId)
        : [...prev.watchLater, videoId],
    }));
  };

  const toggleHardVideo = (videoId: string) => {
    setStudentLists(prev => ({
      ...prev,
      hardVideos: prev.hardVideos.includes(videoId)
        ? prev.hardVideos.filter(id => id !== videoId)
        : [...prev.hardVideos, videoId],
    }));
  };

  const createStudyPlan = (examDate: string) => {
    // Mock implementation
    console.log('Creating study plan for exam date:', examDate);
  };

  return (
    <DataContext.Provider
      value={{
        subjects,
        videos,
        notes,
        discussions,
        badges,
        certificates,
        studyPlan,
        studentLists,
        analytics,
        adminAnalytics,
        pricingPlans,
        updateVideoProgress,
        addNote,
        deleteNote,
        addComment,
        addReply,
        toggleFavorite,
        toggleWatchLater,
        toggleHardVideo,
        createStudyPlan,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
