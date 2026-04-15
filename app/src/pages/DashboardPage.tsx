import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Play, Clock, BarChart3, Award, 
  Heart, Bookmark, AlertCircle, ChevronLeft,
  Flame, Target, CheckCircle, ExternalLink, LogOut
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { toast } from 'sonner';

// Progress Ring Component
function ProgressRing({ progress, size = 120, strokeWidth = 10 }: { progress: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E2E8F0"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#2E6BFF"
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold text-[#1A2B4C]">{progress}%</span>
      </div>
    </div>
  );
}

// XP Bar Component
function XPBar({ current, max }: { current: number; max: number }) {
  const percentage = (current / max) * 100;
  
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <span className="font-bold text-[#1A2B4C]">المستوى 7 — متعلم نشط</span>
        <span className="text-sm text-[#6B7A99]">{current.toLocaleString()} / {max.toLocaleString()} XP</span>
      </div>
      <div className="h-3 bg-[#E2E8F0] rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-[#2E6BFF] to-[#27C079] rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const { 
    subjects, videos, badges, analytics, 
    studentLists, studyPlan 
  } = useData();
  const [activeTab, setActiveTab] = useState<'overview' | 'lists' | 'badges'>('overview');

  // Get resume video
  const resumeVideo = videos
    .filter(v => v.progress.watchedSeconds > 0 && !v.progress.completed)
    .sort((a, b) => new Date(b.progress.lastWatchedAt).getTime() - new Date(a.progress.lastWatchedAt).getTime())[0];

  // Get favorite videos
  const favoriteVideos = videos.filter(v => studentLists.favorites.includes(v.id));
  const watchLaterVideos = videos.filter(v => studentLists.watchLater.includes(v.id));
  const hardVideos = videos.filter(v => studentLists.hardVideos.includes(v.id));

  // Calculate overall progress
  const totalVideos = subjects.reduce((acc, s) => acc + s.totalVideos, 0);
  const completedVideos = subjects.reduce((acc, s) => acc + s.completedVideos, 0);
  const overallProgress = totalVideos > 0 ? Math.round((completedVideos / totalVideos) * 100) : 0;

  const handleLogout = () => {
    logout();
    toast.success('تم تسجيل الخروج بنجاح');
  };

  return (
    <div className="min-h-screen bg-[#F6F8FA]">
      {/* Navigation */}
      <nav className="bg-white border-b border-[#E2E8F0] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Link to="/" className="text-xl font-bold text-[#1A2B4C]">
                Pass Your License
              </Link>
              <div className="hidden md:flex items-center gap-6">
                <Link to="/dashboard" className="text-[#2E6BFF] font-semibold">
                  لوحة التحكم
                </Link>
                <Link to="/library" className="text-[#6B7A99] hover:text-[#2E6BFF] transition-colors">
                  مكتبة الفيديو
                </Link>
                <a 
                  href="https://nursing-quiz.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#6B7A99] hover:text-[#2E6BFF] transition-colors flex items-center gap-1"
                >
                  الاختبارات
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#2E6BFF] rounded-full flex items-center justify-center text-white font-bold">
                  {user?.name?.[0] || 'U'}
                </div>
                <span className="hidden md:block text-[#1A2B4C] font-medium">{user?.name}</span>
              </div>
              <button 
                onClick={handleLogout}
                className="p-2 text-[#6B7A99] hover:text-[#E94E4E] transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-[#1A2B4C] mb-2">
            أهلاً، {user?.name} 👋
          </h1>
          <p className="text-[#6B7A99]">
            لديك {analytics.videosInProgress} دروس غير مكتملة. أكمل تعلمك الآن!
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#EAF2FF] rounded-lg flex items-center justify-center">
                <Play className="w-5 h-5 text-[#2E6BFF]" />
              </div>
              <span className="text-sm text-[#6B7A99]">دروس مكتملة</span>
            </div>
            <p className="text-2xl font-bold text-[#1A2B4C]">{analytics.videosCompleted}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#EAF2FF] rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-[#2E6BFF]" />
              </div>
              <span className="text-sm text-[#6B7A99]">وقت المشاهدة</span>
            </div>
            <p className="text-2xl font-bold text-[#1A2B4C]">
              {Math.floor(analytics.totalWatchTime / 3600)}س
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#EAF2FF] rounded-lg flex items-center justify-center">
                <Flame className="w-5 h-5 text-[#F5A623]" />
              </div>
              <span className="text-sm text-[#6B7A99]">السلسلة</span>
            </div>
            <p className="text-2xl font-bold text-[#1A2B4C]">{analytics.streakDays} أيام</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#EAF2FF] rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-[#27C079]" />
              </div>
              <span className="text-sm text-[#6B7A99]">التقدم الكلي</span>
            </div>
            <p className="text-2xl font-bold text-[#1A2B4C]">{overallProgress}%</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Resume Watching */}
            {resumeVideo && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="text-lg font-bold text-[#1A2B4C] mb-4 flex items-center gap-2">
                  <Play className="w-5 h-5 text-[#2E6BFF]" />
                  استئناف المشاهدة
                </h2>
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative w-full md:w-48 h-28 rounded-xl overflow-hidden flex-shrink-0">
                    <img 
                      src={resumeVideo.thumbnail} 
                      alt={resumeVideo.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <Play className="w-10 h-10 text-white" fill="white" />
                    </div>
                    <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      {Math.floor(resumeVideo.progress.watchedSeconds / 60)}:
                      {String(Math.floor(resumeVideo.progress.watchedSeconds % 60)).padStart(2, '0')}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#1A2B4C] mb-1">{resumeVideo.title}</h3>
                    <p className="text-sm text-[#6B7A99] mb-3">
                      {subjects.find(s => s.id === resumeVideo.subjectId)?.name}
                    </p>
                    <div className="flex items-center gap-3">
                      <Link 
                        to={`/video/${resumeVideo.id}`}
                        className="btn-primary text-sm py-2 px-4 flex items-center gap-2"
                      >
                        <Play className="w-4 h-4" />
                        استئناف
                      </Link>
                      <div className="flex-1 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-[#2E6BFF] rounded-full"
                          style={{ width: `${(resumeVideo.progress.watchedSeconds / resumeVideo.duration) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="flex border-b border-[#E2E8F0]">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`flex-1 py-4 text-center font-medium transition-colors ${
                    activeTab === 'overview' 
                      ? 'text-[#2E6BFF] border-b-2 border-[#2E6BFF]' 
                      : 'text-[#6B7A99] hover:text-[#1A2B4C]'
                  }`}
                >
                  نظرة عامة
                </button>
                <button
                  onClick={() => setActiveTab('lists')}
                  className={`flex-1 py-4 text-center font-medium transition-colors ${
                    activeTab === 'lists' 
                      ? 'text-[#2E6BFF] border-b-2 border-[#2E6BFF]' 
                      : 'text-[#6B7A99] hover:text-[#1A2B4C]'
                  }`}
                >
                  قوائمي
                </button>
                <button
                  onClick={() => setActiveTab('badges')}
                  className={`flex-1 py-4 text-center font-medium transition-colors ${
                    activeTab === 'badges' 
                      ? 'text-[#2E6BFF] border-b-2 border-[#2E6BFF]' 
                      : 'text-[#6B7A99] hover:text-[#1A2B4C]'
                  }`}
                >
                  الإنجازات
                </button>
              </div>

              <div className="p-6">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    {/* Subjects Progress */}
                    <div>
                      <h3 className="font-semibold text-[#1A2B4C] mb-4">تقدم المواد</h3>
                      <div className="space-y-3">
                        {subjects.slice(0, 4).map((subject) => (
                          <div key={subject.id} className="flex items-center gap-4">
                            <span className="text-sm text-[#1A2B4C] w-32 truncate">{subject.name}</span>
                            <div className="flex-1 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-[#2E6BFF] rounded-full transition-all"
                                style={{ width: `${subject.progress}%` }}
                              />
                            </div>
                            <span className="text-sm text-[#6B7A99] w-10">{subject.progress}%</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Study Plan */}
                    {studyPlan && (
                      <div>
                        <h3 className="font-semibold text-[#1A2B4C] mb-4">الخطة الدراسية</h3>
                        <div className="bg-[#F6F8FA] rounded-xl p-4">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-sm text-[#6B7A99]">تاريخ الامتحان</span>
                            <span className="font-semibold text-[#1A2B4C]">{studyPlan.examDate}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[#6B7A99]">الأسابيع المتبقية</span>
                            <span className="font-semibold text-[#2E6BFF]">{studyPlan.totalWeeks} أسابيع</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'lists' && (
                  <div className="space-y-6">
                    {/* Favorites */}
                    <div>
                      <h3 className="font-semibold text-[#1A2B4C] mb-3 flex items-center gap-2">
                        <Heart className="w-5 h-5 text-[#E94E4E]" />
                        المفضلة ({favoriteVideos.length})
                      </h3>
                      {favoriteVideos.length > 0 ? (
                        <div className="space-y-2">
                          {favoriteVideos.slice(0, 3).map((video) => (
                            <Link 
                              key={video.id}
                              to={`/video/${video.id}`}
                              className="flex items-center gap-3 p-3 bg-[#F6F8FA] rounded-lg hover:bg-[#EAF2FF] transition-colors"
                            >
                              <Play className="w-4 h-4 text-[#2E6BFF]" />
                              <span className="text-sm text-[#1A2B4C] flex-1">{video.title}</span>
                              <ChevronLeft className="w-4 h-4 text-[#6B7A99]" />
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-[#6B7A99]">لا توجد فيديوهات في المفضلة</p>
                      )}
                    </div>

                    {/* Watch Later */}
                    <div>
                      <h3 className="font-semibold text-[#1A2B4C] mb-3 flex items-center gap-2">
                        <Bookmark className="w-5 h-5 text-[#2E6BFF]" />
                        لمشاهدته لاحقاً ({watchLaterVideos.length})
                      </h3>
                      {watchLaterVideos.length > 0 ? (
                        <div className="space-y-2">
                          {watchLaterVideos.slice(0, 3).map((video) => (
                            <Link 
                              key={video.id}
                              to={`/video/${video.id}`}
                              className="flex items-center gap-3 p-3 bg-[#F6F8FA] rounded-lg hover:bg-[#EAF2FF] transition-colors"
                            >
                              <Play className="w-4 h-4 text-[#2E6BFF]" />
                              <span className="text-sm text-[#1A2B4C] flex-1">{video.title}</span>
                              <ChevronLeft className="w-4 h-4 text-[#6B7A99]" />
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-[#6B7A99]">لا توجد فيديوهات محفوظة</p>
                      )}
                    </div>

                    {/* Hard Videos */}
                    <div>
                      <h3 className="font-semibold text-[#1A2B4C] mb-3 flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-[#F5A623]" />
                        يحتاج مراجعة ({hardVideos.length})
                      </h3>
                      {hardVideos.length > 0 ? (
                        <div className="space-y-2">
                          {hardVideos.slice(0, 3).map((video) => (
                            <Link 
                              key={video.id}
                              to={`/video/${video.id}`}
                              className="flex items-center gap-3 p-3 bg-[#F6F8FA] rounded-lg hover:bg-[#EAF2FF] transition-colors"
                            >
                              <Play className="w-4 h-4 text-[#2E6BFF]" />
                              <span className="text-sm text-[#1A2B4C] flex-1">{video.title}</span>
                              <ChevronLeft className="w-4 h-4 text-[#6B7A99]" />
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-[#6B7A99]">لا توجد فيديوهات محددة للمراجعة</p>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === 'badges' && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {badges.map((badge) => (
                      <div 
                        key={badge.id}
                        className={`p-4 rounded-xl text-center ${
                          badge.earnedAt 
                            ? 'bg-[#EAF2FF] ring-2 ring-[#27C079]' 
                            : 'bg-[#F6F8FA]'
                        }`}
                      >
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 ${
                          badge.earnedAt ? 'bg-[#27C079]' : 'bg-[#F5A623]'
                        }`}>
                          <Award className="w-8 h-8 text-white" />
                        </div>
                        <h4 className="font-semibold text-[#1A2B4C] text-sm mb-1">{badge.name}</h4>
                        <p className="text-xs text-[#6B7A99]">
                          {badge.earnedAt ? 'مكتمل' : `${badge.progress}%`}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* XP Bar */}
            <XPBar current={user?.xp || 4240} max={5000} />

            {/* Progress Ring */}
            <div className="bg-white rounded-xl p-6 shadow-sm text-center">
              <h3 className="font-semibold text-[#1A2B4C] mb-4">التقدم الأسبوعي</h3>
              <div className="flex justify-center">
                <ProgressRing progress={65} />
              </div>
              <p className="text-sm text-[#6B7A99] mt-4">
                أكملت 65% من خطتك الأسبوعية
              </p>
            </div>

            {/* Analytics */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-semibold text-[#1A2B4C] mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-[#2E6BFF]" />
                إحصائيات سريعة
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#6B7A99]">متوسط وقت الجلسة</span>
                  <span className="font-semibold text-[#1A2B4C]">{analytics.averageSessionLength} دقيقة</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#6B7A99]">أكثر مادة نشاطاً</span>
                  <span className="font-semibold text-[#1A2B4C]">{analytics.mostActiveSubject}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#6B7A99]">آخر نشاط</span>
                  <span className="font-semibold text-[#1A2B4C]">{analytics.lastActivity}</span>
                </div>
              </div>
            </div>

            {/* Certificate CTA */}
            <div className="bg-gradient-to-br from-[#2E6BFF] to-[#1a5aee] rounded-xl p-6 text-white">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle className="w-8 h-8" />
                <h3 className="font-bold">شهادة الإكمال</h3>
              </div>
              <p className="text-white/80 text-sm mb-4">
                أكمل جميع الدروس واحصل على شهادتك المعتمدة
              </p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-white rounded-full"
                    style={{ width: `${overallProgress}%` }}
                  />
                </div>
                <span className="text-sm font-semibold">{overallProgress}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
