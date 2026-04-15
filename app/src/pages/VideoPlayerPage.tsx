import { useState, useRef, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Play, Pause, Volume2, VolumeX, Maximize, SkipBack, SkipForward,
  MessageSquare, Paperclip, FileText, Heart, Bookmark, 
  AlertCircle, Send, ChevronLeft, Pin,
  Download, Clock, LogOut
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { toast } from 'sonner';

// Format seconds to MM:SS
function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export default function VideoPlayerPage() {
  const { videoId } = useParams<{ videoId: string }>();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { 
    subjects, videos, notes, discussions, 
    addNote, deleteNote, 
    addComment, addReply, toggleFavorite, toggleWatchLater, toggleHardVideo,
    studentLists
  } = useData();

  const video = videos.find(v => v.id === videoId);
  const subject = subjects.find(s => s.id === video?.subjectId);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [activeTab, setActiveTab] = useState<'notes' | 'attachments' | 'discussion'>('notes');
  const [noteContent, setNoteContent] = useState('');
  const [commentContent, setCommentContent] = useState('');
  const [replyContent, setReplyContent] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [showWatermark] = useState(true);

  const videoContainerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (video) {
      setCurrentTime(video.progress.watchedSeconds);
    }
  }, [video]);

  if (!video) {
    return (
      <div className="min-h-screen bg-[#F6F8FA] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#6B7A99] mb-4">الفيديو غير موجود</p>
          <Link to="/library" className="btn-primary">العودة للمكتبة</Link>
        </div>
      </div>
    );
  }

  const isFavorite = studentLists.favorites.includes(video.id);
  const isWatchLater = studentLists.watchLater.includes(video.id);
  const isHard = studentLists.hardVideos.includes(video.id);
  const videoNotes = notes.filter(n => n.videoId === video.id);
  const videoDiscussions = discussions.filter(d => d.videoId === video.id);

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (progressRef.current) {
      const rect = progressRef.current.getBoundingClientRect();
      const pos = (e.clientX - rect.right) / rect.width;
      const newTime = Math.max(0, Math.min(video.duration, video.duration * Math.abs(pos)));
      setCurrentTime(newTime);
    }
  };

  const handleAddNote = () => {
    if (noteContent.trim()) {
      addNote(video.id, currentTime, noteContent);
      setNoteContent('');
      toast.success('تم حفظ الملاحظة');
    }
  };

  const handleAddComment = () => {
    if (commentContent.trim()) {
      addComment(video.id, commentContent);
      setCommentContent('');
      toast.success('تم نشر التعليق');
    }
  };

  const handleAddReply = (commentId: string) => {
    if (replyContent.trim()) {
      addReply(commentId, replyContent);
      setReplyContent('');
      setReplyingTo(null);
      toast.success('تم نشر الرد');
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('تم تسجيل الخروج بنجاح');
  };

  const speedOptions = [0.5, 0.75, 1, 1.25, 1.5, 2];

  return (
    <div className="min-h-screen bg-[#F6F8FA]">
      {/* Navigation */}
      <nav className="bg-white border-b border-[#E2E8F0] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigate(-1)}
                className="p-2 hover:bg-[#F6F8FA] rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-[#6B7A99]" />
              </button>
              <div>
                <h1 className="font-semibold text-[#1A2B4C] truncate max-w-md">{video.title}</h1>
                <p className="text-sm text-[#6B7A99]">{subject?.name}</p>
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Video Player */}
          <div className="lg:col-span-2 space-y-4">
            {/* Player */}
            <div 
              ref={videoContainerRef}
              className="relative aspect-video bg-black rounded-2xl overflow-hidden group"
              onContextMenu={(e) => e.preventDefault()}
            >
              {/* Video Thumbnail / Placeholder */}
              <img 
                src={video.thumbnail} 
                alt={video.title}
                className="w-full h-full object-cover"
              />

              {/* Watermark */}
              {showWatermark && (
                <div className="watermark-animate absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/20 text-lg font-bold whitespace-nowrap select-none pointer-events-none z-10">
                  {user?.email}
                </div>
              )}

              {/* Play Overlay */}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 z-20">
                  <button 
                    onClick={() => setIsPlaying(true)}
                    className="w-20 h-20 bg-[#2E6BFF] rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <Play className="w-10 h-10 text-white mr-1" fill="white" />
                  </button>
                </div>
              )}

              {/* Controls */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 z-30">
                {/* Progress Bar */}
                <div 
                  ref={progressRef}
                  className="h-2 bg-white/30 rounded-full mb-4 cursor-pointer overflow-hidden"
                  onClick={handleProgressClick}
                >
                  <div 
                    className="h-full bg-[#2E6BFF] rounded-full transition-all"
                    style={{ width: `${(currentTime / video.duration) * 100}%` }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="text-white hover:text-[#2E6BFF] transition-colors"
                    >
                      {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                    </button>
                    <button className="text-white hover:text-[#2E6BFF] transition-colors">
                      <SkipBack className="w-5 h-5" />
                    </button>
                    <button className="text-white hover:text-[#2E6BFF] transition-colors">
                      <SkipForward className="w-5 h-5" />
                    </button>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setIsMuted(!isMuted)}
                        className="text-white hover:text-[#2E6BFF] transition-colors"
                      >
                        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                      </button>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={isMuted ? 0 : volume}
                        onChange={(e) => setVolume(parseFloat(e.target.value))}
                        className="w-20 h-1 bg-white/30 rounded-full appearance-none cursor-pointer"
                      />
                    </div>
                    <span className="text-white text-sm">
                      {formatTime(currentTime)} / {formatTime(video.duration)}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Speed Control */}
                    <div className="relative">
                      <button 
                        onClick={() => setShowSpeedMenu(!showSpeedMenu)}
                        className="text-white hover:text-[#2E6BFF] transition-colors text-sm"
                      >
                        {playbackSpeed}x
                      </button>
                      {showSpeedMenu && (
                        <div className="absolute bottom-full left-0 mb-2 bg-black/90 rounded-lg overflow-hidden">
                          {speedOptions.map((speed) => (
                            <button
                              key={speed}
                              onClick={() => { setPlaybackSpeed(speed); setShowSpeedMenu(false); }}
                              className={`block w-full px-4 py-2 text-sm text-right hover:bg-white/10 ${
                                playbackSpeed === speed ? 'text-[#2E6BFF]' : 'text-white'
                              }`}
                            >
                              {speed}x
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <button className="text-white hover:text-[#2E6BFF] transition-colors">
                      <Maximize className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Video Info */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold text-[#1A2B4C] mb-2">{video.title}</h2>
                  <p className="text-[#6B7A99]">{video.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => toggleFavorite(video.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      isFavorite ? 'bg-[#E94E4E]/10 text-[#E94E4E]' : 'bg-[#F6F8FA] text-[#6B7A99] hover:text-[#E94E4E]'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                  </button>
                  <button 
                    onClick={() => toggleWatchLater(video.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      isWatchLater ? 'bg-[#2E6BFF]/10 text-[#2E6BFF]' : 'bg-[#F6F8FA] text-[#6B7A99] hover:text-[#2E6BFF]'
                    }`}
                  >
                    <Bookmark className={`w-5 h-5 ${isWatchLater ? 'fill-current' : ''}`} />
                  </button>
                  <button 
                    onClick={() => toggleHardVideo(video.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      isHard ? 'bg-[#F5A623]/10 text-[#F5A623]' : 'bg-[#F6F8FA] text-[#6B7A99] hover:text-[#F5A623]'
                    }`}
                  >
                    <AlertCircle className={`w-5 h-5 ${isHard ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Progress */}
              <div className="flex items-center gap-4">
                <div className="flex-1 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#2E6BFF] rounded-full"
                    style={{ width: `${(currentTime / video.duration) * 100}%` }}
                  />
                </div>
                <span className="text-sm text-[#6B7A99]">
                  {Math.round((currentTime / video.duration) * 100)}% مكتمل
                </span>
              </div>
            </div>
          </div>

          {/* Sidebar Tabs */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {/* Tab Headers */}
            <div className="flex border-b border-[#E2E8F0]">
              <button
                onClick={() => setActiveTab('notes')}
                className={`flex-1 py-4 text-center font-medium transition-colors flex items-center justify-center gap-2 ${
                  activeTab === 'notes' 
                    ? 'text-[#2E6BFF] border-b-2 border-[#2E6BFF]' 
                    : 'text-[#6B7A99] hover:text-[#1A2B4C]'
                }`}
              >
                <FileText className="w-4 h-4" />
                ملاحظات
              </button>
              <button
                onClick={() => setActiveTab('attachments')}
                className={`flex-1 py-4 text-center font-medium transition-colors flex items-center justify-center gap-2 ${
                  activeTab === 'attachments' 
                    ? 'text-[#2E6BFF] border-b-2 border-[#2E6BFF]' 
                    : 'text-[#6B7A99] hover:text-[#1A2B4C]'
                }`}
              >
                <Paperclip className="w-4 h-4" />
                مرفقات
              </button>
              <button
                onClick={() => setActiveTab('discussion')}
                className={`flex-1 py-4 text-center font-medium transition-colors flex items-center justify-center gap-2 ${
                  activeTab === 'discussion' 
                    ? 'text-[#2E6BFF] border-b-2 border-[#2E6BFF]' 
                    : 'text-[#6B7A99] hover:text-[#1A2B4C]'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                نقاش
              </button>
            </div>

            {/* Tab Content */}
            <div className="p-4 h-[500px] overflow-y-auto">
              {activeTab === 'notes' && (
                <div className="space-y-4">
                  {/* Add Note */}
                  <div className="bg-[#F6F8FA] rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Clock className="w-4 h-4 text-[#2E6BFF]" />
                      <span className="text-sm text-[#6B7A99]">عند {formatTime(currentTime)}</span>
                    </div>
                    <textarea
                      value={noteContent}
                      onChange={(e) => setNoteContent(e.target.value)}
                      placeholder="اكتب ملاحظتك هنا..."
                      className="w-full p-3 border border-[#E2E8F0] rounded-lg input-focus resize-none text-sm"
                      rows={3}
                    />
                    <button 
                      onClick={handleAddNote}
                      disabled={!noteContent.trim()}
                      className="mt-2 w-full btn-primary text-sm py-2 disabled:opacity-50"
                    >
                      حفظ الملاحظة
                    </button>
                  </div>

                  {/* Notes List */}
                  <div className="space-y-3">
                    {videoNotes.length > 0 ? (
                      videoNotes.map((note) => (
                        <div key={note.id} className="bg-[#F6F8FA] rounded-xl p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-[#2E6BFF] font-medium">
                              {formatTime(note.timestamp)}
                            </span>
                            <button 
                              onClick={() => deleteNote(note.id)}
                              className="text-[#6B7A99] hover:text-[#E94E4E] text-sm"
                            >
                              حذف
                            </button>
                          </div>
                          <p className="text-[#1A2B4C] text-sm">{note.content}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-[#6B7A99] py-8">
                        لا توجد ملاحظات بعد. أضف ملاحظتك الأولى!
                      </p>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'attachments' && (
                <div className="space-y-3">
                  {video.attachments.length > 0 ? (
                    video.attachments.map((attachment) => (
                      <div 
                        key={attachment.id} 
                        className="flex items-center gap-3 p-4 bg-[#F6F8FA] rounded-xl hover:bg-[#EAF2FF] transition-colors cursor-pointer group"
                      >
                        <div className="w-10 h-10 bg-[#2E6BFF] rounded-lg flex items-center justify-center flex-shrink-0">
                          {attachment.type === 'pdf' ? (
                            <FileText className="w-5 h-5 text-white" />
                          ) : (
                            <Paperclip className="w-5 h-5 text-white" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-[#1A2B4C] truncate">{attachment.name}</p>
                          <p className="text-sm text-[#6B7A99]">
                            {(attachment.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                        <Download className="w-5 h-5 text-[#6B7A99] group-hover:text-[#2E6BFF]" />
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-[#6B7A99] py-8">
                      لا توجد ملفات مرفقة
                    </p>
                  )}
                </div>
              )}

              {activeTab === 'discussion' && (
                <div className="space-y-4">
                  {/* Add Comment */}
                  <div className="bg-[#F6F8FA] rounded-xl p-4">
                    <textarea
                      value={commentContent}
                      onChange={(e) => setCommentContent(e.target.value)}
                      placeholder="اكتب سؤالك أو تعليقك..."
                      className="w-full p-3 border border-[#E2E8F0] rounded-lg input-focus resize-none text-sm"
                      rows={3}
                    />
                    <button 
                      onClick={handleAddComment}
                      disabled={!commentContent.trim()}
                      className="mt-2 w-full btn-primary text-sm py-2 disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      نشر التعليق
                    </button>
                  </div>

                  {/* Comments List */}
                  <div className="space-y-4">
                    {videoDiscussions.length > 0 ? (
                      videoDiscussions.map((comment) => (
                        <div key={comment.id} className="bg-[#F6F8FA] rounded-xl p-4">
                          <div className="flex items-start gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${
                              comment.isAdmin ? 'bg-[#2E6BFF]' : 'bg-[#6B7A99]'
                            }`}>
                              {comment.userName[0]}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-semibold text-[#1A2B4C] text-sm">{comment.userName}</span>
                                {comment.isAdmin && (
                                  <span className="admin-badge">إجابة رسمية</span>
                                )}
                                {comment.isPinned && (
                                  <Pin className="w-4 h-4 text-[#2E6BFF]" />
                                )}
                              </div>
                              <p className="text-[#1A2B4C] text-sm">{comment.content}</p>
                              <div className="flex items-center gap-4 mt-2">
                                <button 
                                  onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                                  className="text-sm text-[#6B7A99] hover:text-[#2E6BFF]"
                                >
                                  رد
                                </button>
                                <span className="text-xs text-[#6B7A99]">
                                  {new Date(comment.createdAt).toLocaleDateString('ar-SA')}
                                </span>
                              </div>

                              {/* Reply Input */}
                              {replyingTo === comment.id && (
                                <div className="mt-3 flex gap-2">
                                  <input
                                    type="text"
                                    value={replyContent}
                                    onChange={(e) => setReplyContent(e.target.value)}
                                    placeholder="اكتب ردك..."
                                    className="flex-1 p-2 border border-[#E2E8F0] rounded-lg input-focus text-sm"
                                  />
                                  <button 
                                    onClick={() => handleAddReply(comment.id)}
                                    className="btn-primary text-sm py-2 px-4"
                                  >
                                    رد
                                  </button>
                                </div>
                              )}

                              {/* Replies */}
                              {comment.replies.length > 0 && (
                                <div className="mt-3 space-y-2 border-r-2 border-[#E2E8F0] pr-3">
                                  {comment.replies.map((reply) => (
                                    <div key={reply.id} className="bg-white rounded-lg p-3">
                                      <div className="flex items-center gap-2 mb-1">
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                                          reply.isAdmin ? 'bg-[#2E6BFF]' : 'bg-[#6B7A99]'
                                        }`}>
                                          {reply.userName[0]}
                                        </div>
                                        <span className="font-semibold text-[#1A2B4C] text-xs">{reply.userName}</span>
                                        {reply.isAdmin && (
                                          <span className="admin-badge text-xs">إجابة رسمية</span>
                                        )}
                                      </div>
                                      <p className="text-[#1A2B4C] text-xs">{reply.content}</p>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-[#6B7A99] py-8">
                        لا توجد تعليقات بعد. كن أول من يسأل!
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
