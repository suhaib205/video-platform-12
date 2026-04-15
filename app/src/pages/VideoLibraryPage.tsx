import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronDown, ChevronLeft, Play, CheckCircle, 
  Clock, ExternalLink, LogOut, BookOpen
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { toast } from 'sonner';

// Subject Icon Component
function SubjectIcon({ iconName }: { iconName: string }) {
  const icons: Record<string, React.ReactNode> = {
    Stethoscope: <span className="text-2xl">🩺</span>,
    Heart: <span className="text-2xl">❤️</span>,
    Pill: <span className="text-2xl">💊</span>,
    Baby: <span className="text-2xl">👶</span>,
    Users: <span className="text-2xl">👥</span>,
    Brain: <span className="text-2xl">🧠</span>,
  };
  return icons[iconName] || <BookOpen className="w-6 h-6 text-[#2E6BFF]" />;
}

export default function VideoLibraryPage() {
  const { user, logout } = useAuth();
  const { subjects, videos } = useData();
  const [expandedSubject, setExpandedSubject] = useState<string | null>('1');
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    logout();
    toast.success('تم تسجيل الخروج بنجاح');
  };

  const toggleSubject = (subjectId: string) => {
    setExpandedSubject(expandedSubject === subjectId ? null : subjectId);
    setExpandedChapter(null);
  };

  const toggleChapter = (chapterId: string) => {
    setExpandedChapter(expandedChapter === chapterId ? null : chapterId);
  };

  // Filter videos by search
  const filteredVideos = searchQuery 
    ? videos.filter(v => v.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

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
                <Link to="/dashboard" className="text-[#6B7A99] hover:text-[#2E6BFF] transition-colors">
                  لوحة التحكم
                </Link>
                <Link to="/library" className="text-[#2E6BFF] font-semibold">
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
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-[#1A2B4C] mb-2">
            مكتبة الفيديوهات
          </h1>
          <p className="text-[#6B7A99]">
            تصفح الدروس حسب المواد والفصول
          </p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="ابحث عن درس..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:w-96 px-4 py-3 border border-[#E2E8F0] rounded-xl input-focus"
          />
        </div>

        {/* Search Results */}
        {searchQuery && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-[#1A2B4C] mb-4">
              نتائج البحث ({filteredVideos.length})
            </h2>
            {filteredVideos.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredVideos.map((video) => (
                  <Link
                    key={video.id}
                    to={`/video/${video.id}`}
                    className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative w-24 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <img 
                          src={video.thumbnail} 
                          alt={video.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                          <Play className="w-6 h-6 text-white" fill="white" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-[#1A2B4C] text-sm truncate">{video.title}</h3>
                        <p className="text-xs text-[#6B7A99] mt-1">
                          {Math.floor(video.duration / 60)} دقيقة
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-[#6B7A99]">لا توجد نتائج مطابقة</p>
            )}
          </div>
        )}

        {/* Subjects Accordion */}
        {!searchQuery && (
          <div className="space-y-4">
            {subjects.map((subject) => (
              <div key={subject.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                {/* Subject Header */}
                <button
                  onClick={() => toggleSubject(subject.id)}
                  className="w-full p-6 flex items-center justify-between hover:bg-[#F6F8FA] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#EAF2FF] rounded-xl flex items-center justify-center">
                      <SubjectIcon iconName={subject.icon} />
                    </div>
                    <div className="text-right">
                      <h3 className="font-bold text-[#1A2B4C]">{subject.name}</h3>
                      <p className="text-sm text-[#6B7A99]">
                        {subject.completedVideos} / {subject.totalVideos} درس مكتمل
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-24 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#2E6BFF] rounded-full transition-all"
                        style={{ width: `${subject.progress}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-[#1A2B4C] w-10">{subject.progress}%</span>
                    <ChevronDown 
                      className={`w-5 h-5 text-[#6B7A99] transition-transform ${
                        expandedSubject === subject.id ? 'rotate-180' : ''
                      }`} 
                    />
                  </div>
                </button>

                {/* Chapters */}
                {expandedSubject === subject.id && (
                  <div className="border-t border-[#E2E8F0]">
                    {subject.chapters.length > 0 ? (
                      subject.chapters.map((chapter) => (
                        <div key={chapter.id} className="border-b border-[#E2E8F0] last:border-b-0">
                          {/* Chapter Header */}
                          <button
                            onClick={() => toggleChapter(chapter.id)}
                            className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#F6F8FA] transition-colors bg-[#F9FAFB]"
                          >
                            <div className="flex items-center gap-3">
                              <BookOpen className="w-5 h-5 text-[#6B7A99]" />
                              <span className="font-semibold text-[#1A2B4C]">{chapter.name}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-sm text-[#6B7A99]">
                                {chapter.videos.length} درس
                              </span>
                              <ChevronDown 
                                className={`w-4 h-4 text-[#6B7A99] transition-transform ${
                                  expandedChapter === chapter.id ? 'rotate-180' : ''
                                }`} 
                              />
                            </div>
                          </button>

                          {/* Videos */}
                          {expandedChapter === chapter.id && (
                            <div className="px-6 pb-4">
                              <div className="space-y-2">
                                {chapter.videos.map((video) => (
                                  <Link
                                    key={video.id}
                                    to={`/video/${video.id}`}
                                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#EAF2FF] transition-colors group"
                                  >
                                    <div className="relative w-32 h-20 rounded-lg overflow-hidden flex-shrink-0">
                                      <img 
                                        src={video.thumbnail} 
                                        alt={video.title}
                                        className="w-full h-full object-cover"
                                      />
                                      <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Play className="w-8 h-8 text-white" fill="white" />
                                      </div>
                                      <div className="absolute bottom-1 left-1 bg-black/70 text-white text-xs px-2 py-0.5 rounded">
                                        {Math.floor(video.duration / 60)}:{String(video.duration % 60).padStart(2, '0')}
                                      </div>
                                    </div>
                                    <div className="flex-1">
                                      <h4 className="font-semibold text-[#1A2B4C] group-hover:text-[#2E6BFF] transition-colors">
                                        {video.title}
                                      </h4>
                                      <p className="text-sm text-[#6B7A99] mt-1 line-clamp-1">
                                        {video.description}
                                      </p>
                                      <div className="flex items-center gap-4 mt-2">
                                        {video.progress.completed && (
                                          <span className="flex items-center gap-1 text-xs text-[#27C079]">
                                            <CheckCircle className="w-4 h-4" />
                                            مكتمل
                                          </span>
                                        )}
                                        {video.progress.watchedSeconds > 0 && !video.progress.completed && (
                                          <span className="flex items-center gap-1 text-xs text-[#2E6BFF]">
                                            <Clock className="w-4 h-4" />
                                            متبقي {Math.floor((video.duration - video.progress.watchedSeconds) / 60)} دقيقة
                                          </span>
                                        )}
                                        <span className="text-xs text-[#6B7A99]">
                                          {video.attachments.length} مرفق
                                        </span>
                                      </div>
                                    </div>
                                    <ChevronLeft className="w-5 h-5 text-[#6B7A99] group-hover:text-[#2E6BFF]" />
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))
                    ) : (
                      <div className="px-6 py-8 text-center">
                        <p className="text-[#6B7A99]">الدروس قريباً...</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
