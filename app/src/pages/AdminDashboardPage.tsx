import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, Video, TrendingUp, 
  LogOut, Plus, Edit, Trash2,
  CheckCircle, XCircle, Search
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Stat Card Component
function StatCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  color 
}: { 
  title: string; 
  value: string | number; 
  icon: React.ElementType; 
  trend?: string;
  color: string;
}) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[#6B7A99] text-sm mb-1">{title}</p>
          <p className="text-2xl font-bold text-[#1A2B4C]">{value}</p>
          {trend && (
            <p className="text-sm text-[#27C079] mt-1 flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              {trend}
            </p>
          )}
        </div>
        <div 
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon className="w-6 h-6" style={{ color }} />
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const { logout } = useAuth();
  const { subjects, adminAnalytics } = useData();
  const [activeTab, setActiveTab] = useState<'overview' | 'content' | 'students'>('overview');
  const [showAddVideoDialog, setShowAddVideoDialog] = useState(false);
  const [videoForm, setVideoForm] = useState({
    title: '',
    description: '',
    subjectId: '',
    chapterId: '',
    videoType: 'upload' as 'upload' | 'youtube' | 'external',
    videoUrl: '',
    duration: 0,
  });

  const handleLogout = () => {
    logout();
    toast.success('تم تسجيل الخروج');
  };

  const handleAddVideo = () => {
    toast.success('تم إضافة الفيديو بنجاح (وهمي)');
    setShowAddVideoDialog(false);
  };

  return (
    <div className="min-h-screen bg-[#F6F8FA]">
      {/* Navigation */}
      <nav className="bg-[#1A2B4C] text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Link to="/admin/dashboard" className="text-xl font-bold">
                Pass Your License <span className="text-[#2E6BFF]">Admin</span>
              </Link>
              <div className="hidden md:flex items-center gap-6">
                <button 
                  onClick={() => setActiveTab('overview')}
                  className={`transition-colors ${activeTab === 'overview' ? 'text-[#2E6BFF]' : 'text-white/70 hover:text-white'}`}
                >
                  نظرة عامة
                </button>
                <button 
                  onClick={() => setActiveTab('content')}
                  className={`transition-colors ${activeTab === 'content' ? 'text-[#2E6BFF]' : 'text-white/70 hover:text-white'}`}
                >
                  المحتوى
                </button>
                <button 
                  onClick={() => setActiveTab('students')}
                  className={`transition-colors ${activeTab === 'students' ? 'text-[#2E6BFF]' : 'text-white/70 hover:text-white'}`}
                >
                  الطلاب
                </button>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-white/70 text-sm">المسؤول</span>
              <button 
                onClick={handleLogout}
                className="p-2 text-white/70 hover:text-white transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard 
                title="إجمالي الطلاب"
                value={adminAnalytics.totalStudents.toLocaleString()}
                icon={Users}
                trend="+12% هذا الشهر"
                color="#2E6BFF"
              />
              <StatCard 
                title="اشتراكات نشطة"
                value={adminAnalytics.activeSubscriptions.toLocaleString()}
                icon={CheckCircle}
                trend="+8% هذا الشهر"
                color="#27C079"
              />
              <StatCard 
                title="اشتراكات منتهية"
                value={adminAnalytics.expiredSubscriptions.toLocaleString()}
                icon={XCircle}
                color="#E94E4E"
              />
              <StatCard 
                title="إجمالي الفيديوهات"
                value={adminAnalytics.totalVideos}
                icon={Video}
                color="#F5A623"
              />
            </div>

            {/* Subscription Breakdown */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#1A2B4C] mb-6">توزيع الاشتراكات</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-[#F6F8FA] rounded-xl p-6 text-center">
                  <p className="text-[#6B7A99] mb-2">3 أشهر</p>
                  <p className="text-3xl font-bold text-[#2E6BFF]">
                    {adminAnalytics.subscriptionsByPlan['3months']}
                  </p>
                  <p className="text-sm text-[#6B7A99] mt-1">
                    {Math.round((adminAnalytics.subscriptionsByPlan['3months'] / adminAnalytics.activeSubscriptions) * 100)}%
                  </p>
                </div>
                <div className="bg-[#F6F8FA] rounded-xl p-6 text-center">
                  <p className="text-[#6B7A99] mb-2">6 أشهر</p>
                  <p className="text-3xl font-bold text-[#27C079]">
                    {adminAnalytics.subscriptionsByPlan['6months']}
                  </p>
                  <p className="text-sm text-[#6B7A99] mt-1">
                    {Math.round((adminAnalytics.subscriptionsByPlan['6months'] / adminAnalytics.activeSubscriptions) * 100)}%
                  </p>
                </div>
                <div className="bg-[#F6F8FA] rounded-xl p-6 text-center">
                  <p className="text-[#6B7A99] mb-2">12 شهر</p>
                  <p className="text-3xl font-bold text-[#F5A623]">
                    {adminAnalytics.subscriptionsByPlan['12months']}
                  </p>
                  <p className="text-sm text-[#6B7A99] mt-1">
                    {Math.round((adminAnalytics.subscriptionsByPlan['12months'] / adminAnalytics.activeSubscriptions) * 100)}%
                  </p>
                </div>
              </div>
            </div>

            {/* Most Watched Videos */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#1A2B4C] mb-6">أكثر الفيديوهات مشاهدة</h2>
              <div className="space-y-4">
                {adminAnalytics.mostWatchedVideos.map((video, index) => (
                  <div key={video.videoId} className="flex items-center gap-4 p-4 bg-[#F6F8FA] rounded-xl">
                    <span className="w-8 h-8 bg-[#2E6BFF] text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </span>
                    <div className="flex-1">
                      <p className="font-semibold text-[#1A2B4C]">{video.title}</p>
                      <p className="text-sm text-[#6B7A99]">
                        {video.watchCount} مشاهدة • {Math.floor(video.totalWatchTime / 3600)} ساعة
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Content Tab */}
        {activeTab === 'content' && (
          <div className="space-y-6">
            {/* Add Video Button */}
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#1A2B4C]">إدارة المحتوى</h2>
              <Dialog open={showAddVideoDialog} onOpenChange={setShowAddVideoDialog}>
                <DialogTrigger asChild>
                  <button className="btn-primary flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    إضافة فيديو
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-lg">
                  <DialogHeader>
                    <DialogTitle>إضافة فيديو جديد</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    <div>
                      <label className="block text-sm font-medium text-[#1A2B4C] mb-2">عنوان الفيديو</label>
                      <input
                        type="text"
                        value={videoForm.title}
                        onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })}
                        className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg input-focus"
                        placeholder="أدخل عنوان الفيديو"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1A2B4C] mb-2">الوصف</label>
                      <textarea
                        value={videoForm.description}
                        onChange={(e) => setVideoForm({ ...videoForm, description: e.target.value })}
                        className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg input-focus resize-none"
                        rows={3}
                        placeholder="أدخل وصف الفيديو"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-[#1A2B4C] mb-2">المادة</label>
                        <Select 
                          value={videoForm.subjectId} 
                          onValueChange={(value) => setVideoForm({ ...videoForm, subjectId: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="اختر المادة" />
                          </SelectTrigger>
                          <SelectContent>
                            {subjects.map((s) => (
                              <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#1A2B4C] mb-2">نوع الفيديو</label>
                        <Select 
                          value={videoForm.videoType} 
                          onValueChange={(value: 'upload' | 'youtube' | 'external') => setVideoForm({ ...videoForm, videoType: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="نوع الفيديو" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="upload">رفع مباشر</SelectItem>
                            <SelectItem value="youtube">يوتيوب</SelectItem>
                            <SelectItem value="external">رابط خارجي</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1A2B4C] mb-2">رابط الفيديو</label>
                      <input
                        type="text"
                        value={videoForm.videoUrl}
                        onChange={(e) => setVideoForm({ ...videoForm, videoUrl: e.target.value })}
                        className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg input-focus"
                        placeholder={videoForm.videoType === 'youtube' ? 'رابط يوتيوب' : 'رابط الفيديو'}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1A2B4C] mb-2">المدة (بالدقائق)</label>
                      <input
                        type="number"
                        value={videoForm.duration}
                        onChange={(e) => setVideoForm({ ...videoForm, duration: parseInt(e.target.value) * 60 })}
                        className="w-full px-4 py-2 border border-[#E2E8F0] rounded-lg input-focus"
                        placeholder="30"
                      />
                    </div>
                    <button 
                      onClick={handleAddVideo}
                      className="w-full btn-primary"
                    >
                      إضافة الفيديو
                    </button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Subjects List */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {subjects.map((subject) => (
                <div key={subject.id} className="border-b border-[#E2E8F0] last:border-b-0">
                  <div className="p-6 flex items-center justify-between hover:bg-[#F6F8FA]">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-[#EAF2FF] rounded-xl flex items-center justify-center">
                        <span className="text-2xl">
                          {subject.icon === 'Stethoscope' && '🩺'}
                          {subject.icon === 'Heart' && '❤️'}
                          {subject.icon === 'Pill' && '💊'}
                          {subject.icon === 'Baby' && '👶'}
                          {subject.icon === 'Users' && '👥'}
                          {subject.icon === 'Brain' && '🧠'}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-bold text-[#1A2B4C]">{subject.name}</h3>
                        <p className="text-sm text-[#6B7A99]">
                          {subject.totalVideos} فيديو • {subject.progress}% مكتمل
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-[#6B7A99] hover:text-[#2E6BFF] hover:bg-[#EAF2FF] rounded-lg transition-colors">
                        <Edit className="w-5 h-5" />
                      </button>
                      <button className="p-2 text-[#6B7A99] hover:text-[#E94E4E] hover:bg-[#E94E4E]/10 rounded-lg transition-colors">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  
                  {/* Chapters */}
                  {subject.chapters.length > 0 && (
                    <div className="px-6 pb-4">
                      <div className="border-r-2 border-[#E2E8F0] pr-4 space-y-2">
                        {subject.chapters.map((chapter) => (
                          <div key={chapter.id} className="bg-[#F6F8FA] rounded-lg p-4">
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-[#1A2B4C]">{chapter.name}</span>
                              <span className="text-sm text-[#6B7A99]">{chapter.videos.length} فيديو</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Students Tab */}
        {activeTab === 'students' && (
          <div className="space-y-6">
            {/* Search & Filter */}
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[300px] relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7A99]" />
                <input
                  type="text"
                  placeholder="بحث عن طلاب..."
                  className="w-full pr-10 pl-4 py-3 border border-[#E2E8F0] rounded-xl input-focus"
                />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="حالة الاشتراك" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">الكل</SelectItem>
                  <SelectItem value="active">نشط</SelectItem>
                  <SelectItem value="expired">منتهي</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Students Table */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#F6F8FA]">
                    <tr>
                      <th className="px-6 py-4 text-right text-sm font-semibold text-[#1A2B4C]">الطالب</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold text-[#1A2B4C]">البريد</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold text-[#1A2B4C]">آخر نشاط</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold text-[#1A2B4C]">الحالة</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold text-[#1A2B4C]">التقدم</th>
                    </tr>
                  </thead>
                  <tbody>
                    {adminAnalytics.studentActivity.map((student) => (
                      <tr key={student.userId} className="border-b border-[#E2E8F0] hover:bg-[#F6F8FA]">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#2E6BFF] rounded-full flex items-center justify-center text-white font-bold">
                              {student.userName[0]}
                            </div>
                            <span className="font-medium text-[#1A2B4C]">{student.userName}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-[#6B7A99]">{student.email}</td>
                        <td className="px-6 py-4 text-[#6B7A99]">{student.lastActive}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-sm ${
                            student.subscriptionStatus === 'active' 
                              ? 'bg-[#27C079]/10 text-[#27C079]' 
                              : 'bg-[#E94E4E]/10 text-[#E94E4E]'
                          }`}>
                            {student.subscriptionStatus === 'active' ? 'نشط' : 'منتهي'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-[#2E6BFF] rounded-full"
                                style={{ width: `${student.progress}%` }}
                              />
                            </div>
                            <span className="text-sm text-[#6B7A99]">{student.progress}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
