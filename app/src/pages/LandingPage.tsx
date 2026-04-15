import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Play, Check, ArrowLeft, Shield, Calendar, 
  BarChart3, Award, BookOpen, Clock,
  ExternalLink, Star, Heart, Bookmark, AlertCircle
} from 'lucide-react';
import { useData } from '@/context/DataContext';
import { useAuth } from '@/context/AuthContext';

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
  const { pricingPlans } = useData();
  const { isAuthenticated } = useAuth();
  const heroRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const analyticsRef = useRef<HTMLDivElement>(null);
  const gamificationRef = useRef<HTMLDivElement>(null);
  const libraryRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animation
      gsap.fromTo('.hero-content', 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out' }
      );

      // Features Animation
      gsap.fromTo('.feature-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.1,
          scrollTrigger: {
            trigger: featuresRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Pricing Animation
      gsap.fromTo('.pricing-card',
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.15,
          scrollTrigger: {
            trigger: pricingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Dashboard Animation
      gsap.fromTo('.dashboard-preview',
        { opacity: 0, x: -50 },
        {
          opacity: 1, x: 0, duration: 0.8,
          scrollTrigger: {
            trigger: dashboardRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Analytics Animation
      gsap.fromTo('.analytics-card',
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1, scale: 1, duration: 0.6, stagger: 0.1,
          scrollTrigger: {
            trigger: analyticsRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Gamification Animation
      gsap.fromTo('.badge-card',
        { opacity: 0, y: 30, rotate: -5 },
        {
          opacity: 1, y: 0, rotate: 0, duration: 0.5, stagger: 0.1,
          scrollTrigger: {
            trigger: gamificationRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Library Animation
      gsap.fromTo('.library-item',
        { opacity: 0, x: 30 },
        {
          opacity: 1, x: 0, duration: 0.4, stagger: 0.05,
          scrollTrigger: {
            trigger: libraryRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Player Animation
      gsap.fromTo('.player-container',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8,
          scrollTrigger: {
            trigger: playerRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // CTA Animation
      gsap.fromTo('.cta-content',
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.6,
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-[#F6F8FA]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Link to="/" className="text-xl font-bold text-[#1A2B4C]">
                Pass Your License
              </Link>
              <div className="hidden md:flex items-center gap-6">
                <Link to="/library" className="text-[#6B7A99] hover:text-[#2E6BFF] transition-colors">
                  الفيديوهات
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
              {isAuthenticated ? (
                <Link to="/dashboard" className="btn-primary">
                  لوحة التحكم
                </Link>
              ) : (
                <>
                  <Link to="/login" className="text-[#6B7A99] hover:text-[#1A2B4C] transition-colors">
                    تسجيل الدخول
                  </Link>
                  <Link to="/register" className="btn-primary">
                    اشترك الآن
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&q=80" 
            alt="Medical student studying"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#F6F8FA] via-[#F6F8FA]/90 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <span className="hero-content inline-block text-[#2E6BFF] font-semibold mb-4">
              منصة الفيديوهات — امتداد بنك الأسئلة
            </span>
            <h1 className="hero-content text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A2B4C] mb-6 leading-tight">
              تحضير مرئي.<br />
              <span className="text-[#2E6BFF]">منظم. آمن.</span>
            </h1>
            <p className="hero-content text-lg md:text-xl text-[#6B7A99] mb-8 leading-relaxed">
              دروس تمريضية مسجلة بالكامل، جدول ذكي، ومتابعة تقدم دقيقة.
              استعد لامتحان مزاولة المهنة بثقة واحترافية.
            </p>
            <div className="hero-content flex flex-wrap gap-4 mb-8">
              <Link to={isAuthenticated ? "/dashboard" : "/register"} className="btn-primary flex items-center gap-2">
                <Play className="w-5 h-5" />
                ابدأ الآن
              </Link>
              <Link to="/library" className="btn-secondary flex items-center gap-2">
                تصفح المواضيع
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </div>
            <div className="hero-content flex items-center gap-2 text-[#6B7A99]">
              <span>تواصل مع بنك الأسئلة — اختبر نفسك بعد كل درس</span>
              <a 
                href="https://nursing-quiz.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#2E6BFF] hover:underline flex items-center gap-1"
              >
                nursing-quiz.com
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A2B4C] mb-4">
              كل ما تحتاجه للنجاح
            </h2>
            <p className="text-[#6B7A99] text-lg max-w-2xl mx-auto">
              منصة متكاملة تجمع بين الفيديوهات التعليمية والتتبع الذكي لتحضيرك
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: 'محتوى آمن', desc: 'علامة مائية ديناميكية لحماية المحتوى' },
              { icon: Calendar, title: 'جدول ذكي', desc: 'خطط دراسية تلقائية حسب تاريخ الامتحان' },
              { icon: BarChart3, title: 'تحليلات متقدمة', desc: 'تتبع دقيق للتقدم والأداء' },
              { icon: Award, title: 'شهادات إكمال', desc: 'احصل على شهادتك عند إكمال الدورة' },
            ].map((feature, index) => (
              <div key={index} className="feature-card nursing-card p-6 text-center">
                <div className="w-14 h-14 bg-[#EAF2FF] rounded-xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-7 h-7 text-[#2E6BFF]" />
                </div>
                <h3 className="text-lg font-bold text-[#1A2B4C] mb-2">{feature.title}</h3>
                <p className="text-[#6B7A99]">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section ref={pricingRef} className="py-20 bg-[#F6F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A2B4C] mb-4">
              اختر خطتك
            </h2>
            <p className="text-[#6B7A99] text-lg">
              وصول كامل لجميع الدروس. إلغاء في أي وقت.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingPlans.map((plan) => (
              <div 
                key={plan.id} 
                className={`pricing-card nursing-card p-6 relative ${plan.popular ? 'ring-2 ring-[#2E6BFF]' : ''}`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#2E6BFF] text-white px-4 py-1 rounded-full text-sm font-semibold">
                    الأكثر طلباً
                  </span>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-[#1A2B4C] mb-2">{plan.name}</h3>
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <span className="text-3xl font-bold text-[#2E6BFF]">{plan.price}₪</span>
                    <span className="text-[#6B7A99] line-through">{plan.originalPrice}₪</span>
                  </div>
                  <span className="text-sm text-[#6B7A99]">بعد الخصم</span>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-[#1A2B4C]">
                      <Check className="w-5 h-5 text-[#27C079] flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/register" 
                  className={`block text-center py-3 rounded-xl font-semibold transition-all ${
                    plan.popular 
                      ? 'btn-primary' 
                      : 'bg-[#F6F8FA] text-[#1A2B4C] hover:bg-[#EAF2FF]'
                  }`}
                >
                  اختر اشتراك {plan.name}
                </Link>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-[#6B7A99]">
              هل تبحث عن بنك أسئلة؟{' '}
              <a 
                href="https://nursing-quiz.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#2E6BFF] hover:underline inline-flex items-center gap-1"
              >
                جرّب Pass Your License للاختبارات
                <ExternalLink className="w-4 h-4" />
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section ref={dashboardRef} className="py-20 bg-[#EAF2FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="dashboard-preview">
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-[#2E6BFF] rounded-full flex items-center justify-center text-white font-bold">
                    س
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1A2B4C]">أهلاً، سارة</h3>
                    <p className="text-sm text-[#6B7A99]">المستوى 7 — متعلم نشط</p>
                  </div>
                </div>
                <div className="bg-[#F6F8FA] rounded-xl p-4 mb-4">
                  <p className="text-sm text-[#6B7A99] mb-2">استئناف المشاهدة</p>
                  <p className="font-semibold text-[#1A2B4C]">تمريض الأطفال — الدرس 3</p>
                  <div className="mt-2 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                    <div className="h-full w-[65%] bg-[#2E6BFF] rounded-full" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-[#F6F8FA] rounded-lg p-3 text-center">
                    <Heart className="w-5 h-5 text-[#E94E4E] mx-auto mb-1" />
                    <span className="text-sm text-[#6B7A99]">مفضلة</span>
                  </div>
                  <div className="bg-[#F6F8FA] rounded-lg p-3 text-center">
                    <Bookmark className="w-5 h-5 text-[#2E6BFF] mx-auto mb-1" />
                    <span className="text-sm text-[#6B7A99]">لاحقاً</span>
                  </div>
                  <div className="bg-[#F6F8FA] rounded-lg p-3 text-center">
                    <AlertCircle className="w-5 h-5 text-[#F5A623] mx-auto mb-1" />
                    <span className="text-sm text-[#6B7A99]">صعب</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A2B4C] mb-4">
                لوحة تحكم ذكية
              </h2>
              <p className="text-[#6B7A99] text-lg mb-6">
                تتبع تقدمك بسهولة مع لوحة تحكم متكاملة تعرض لك:
              </p>
              <ul className="space-y-4">
                {[
                  'نسبة الإكمال لكل مادة',
                  'الفيديوهات غير المكتملة',
                  'الدروس المفضلة والمحفوظة',
                  'الإنجازات والشارات',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-[#27C079] rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-[#1A2B4C]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Analytics Section */}
      <section ref={analyticsRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A2B4C] mb-4">
              تحليلات متقدمة
            </h2>
            <p className="text-[#6B7A99] text-lg">
              تعرف على أدائك بدقة مع إحصائيات شاملة
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Clock, label: 'استئناف من', value: 'الدقيقة 12:34', color: '#2E6BFF' },
              { icon: Play, label: 'عدد الإعادات', value: '3 مرات', color: '#27C079' },
              { icon: BookOpen, label: 'غير مكتمل', value: '7 فيديوهات', color: '#F5A623' },
              { icon: Star, label: 'أكثر مادة نشاطاً', value: 'علم الأدوية', color: '#E94E4E' },
            ].map((stat, idx) => (
              <div key={idx} className="analytics-card nursing-card p-6 text-center">
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <stat.icon className="w-7 h-7" style={{ color: stat.color }} />
                </div>
                <p className="text-sm text-[#6B7A99] mb-1">{stat.label}</p>
                <p className="text-xl font-bold text-[#1A2B4C]">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gamification Section */}
      <section ref={gamificationRef} className="py-20 bg-[#F6F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A2B4C] mb-4">
                كافئ تقدمك
              </h2>
              <p className="text-[#6B7A99] text-lg mb-6">
                احصل على شارات الإكمال لكل مادة وشهادة نهائية عند إتمام الدورة
              </p>
              <div className="bg-white rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#1A2B4C] font-semibold">المستوى 7 — متعلم نشط</span>
                  <span className="text-[#6B7A99]">4,240 / 5,000 XP</span>
                </div>
                <div className="h-3 bg-[#E2E8F0] rounded-full overflow-hidden">
                  <div className="h-full w-[85%] bg-gradient-to-r from-[#2E6BFF] to-[#27C079] rounded-full" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                { name: 'تمريض الأطفال', status: 'earned', icon: Award },
                { name: 'أساسيات التمريض', status: 'earned', icon: Award },
                { name: 'علم الأدوية', status: 'pending', icon: Award },
              ].map((badge, idx) => (
                <div key={idx} className={`badge-card nursing-card p-4 text-center ${badge.status === 'earned' ? 'ring-2 ring-[#27C079]' : ''}`}>
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 ${badge.status === 'earned' ? 'bg-[#27C079]' : 'bg-[#F5A623]'}`}>
                    <badge.icon className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm font-semibold text-[#1A2B4C]">{badge.name}</p>
                  <span className={`text-xs ${badge.status === 'earned' ? 'text-[#27C079]' : 'text-[#F5A623]'}`}>
                    {badge.status === 'earned' ? 'مكتمل' : '80%'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Library Section */}
      <section ref={libraryRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A2B4C] mb-4">
              مكتبة الفيديوهات المنظمة
            </h2>
            <p className="text-[#6B7A99] text-lg">
              تصفح الدروس حسب المواد والفصول
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <div className="nursing-card overflow-hidden">
              {[
                { name: 'أساسيات التمريض', videos: 12, progress: 75, expanded: true },
                { name: 'التمريض الباطني الجراحي', videos: 18, progress: 45 },
                { name: 'علم الأدوية', videos: 15, progress: 30 },
                { name: 'تمريض الأمومة', videos: 10, progress: 0 },
                { name: 'تمريض الأطفال', videos: 14, progress: 65 },
                { name: 'التمريض النفسي', videos: 12, progress: 0 },
              ].map((subject, idx) => (
                <div key={idx} className="library-item border-b border-[#E2E8F0] last:border-b-0">
                  <div className="p-4 flex items-center justify-between hover:bg-[#F6F8FA] transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <BookOpen className="w-5 h-5 text-[#2E6BFF]" />
                      <span className="font-semibold text-[#1A2B4C]">{subject.name}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-[#6B7A99]">{subject.videos} فيديو</span>
                      <div className="w-24 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-[#27C079] rounded-full transition-all"
                          style={{ width: `${subject.progress}%` }}
                        />
                      </div>
                      <span className="text-sm text-[#27C079] w-10">{subject.progress}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Video Player Section */}
      <section ref={playerRef} className="py-20 bg-[#EAF2FF]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A2B4C] mb-4">
              مشغل آمن مع علامة مائية
            </h2>
            <p className="text-[#6B7A99] text-lg">
              البريد الإلكتروني يتحرك على الشاشة لمنع التسجيل
            </p>
          </div>
          
          <div className="player-container relative aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&q=80" 
              alt="Video thumbnail"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-[#2E6BFF] rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                <Play className="w-10 h-10 text-white mr-1" fill="white" />
              </div>
            </div>
            <div className="watermark-animate absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/30 text-xl font-bold whitespace-nowrap select-none pointer-events-none">
              sohaib2005200555@gmail.com
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-4">
                  <Play className="w-6 h-6 cursor-pointer" />
                  <span className="text-sm">12:34 / 30:00</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm">1x</span>
                  <span className="text-sm">الجودة</span>
                </div>
              </div>
              <div className="mt-2 h-1 bg-white/30 rounded-full overflow-hidden">
                <div className="h-full w-[40%] bg-[#2E6BFF] rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="py-20 bg-[#F6F8FA]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="cta-content">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A2B4C] mb-4">
              ابدأ تحضيرك المرئي اليوم
            </h2>
            <p className="text-[#6B7A99] text-lg mb-8">
              اشتراك واحد = فيديوهات منظمة + جدول ذكي + شهادة إكمال
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/register" className="btn-primary flex items-center gap-2">
                اشترك الآن
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <a 
                href="https://nursing-quiz.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex items-center gap-2"
              >
                العودة إلى بنك الأسئلة
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-[#E2E8F0] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-[#1A2B4C] mb-4">Pass Your License</h3>
              <p className="text-[#6B7A99]">
                منصة متكاملة لتحضير امتحان مزاولة مهنة التمريض
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#1A2B4C] mb-4">روابط سريعة</h4>
              <ul className="space-y-2">
                <li><Link to="/library" className="text-[#6B7A99] hover:text-[#2E6BFF]">مكتبة الفيديوهات</Link></li>
                <li><a href="https://nursing-quiz.com" className="text-[#6B7A99] hover:text-[#2E6BFF]">بنك الأسئلة</a></li>
                <li><Link to="/login" className="text-[#6B7A99] hover:text-[#2E6BFF]">تسجيل الدخول</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-[#1A2B4C] mb-4">الدعم</h4>
              <p className="text-[#6B7A99] mb-2">passyourlicense@nursing-quiz.org</p>
              <p className="text-[#6B7A99]">وقت الاستجابة: خلال 24 ساعة</p>
            </div>
          </div>
          <div className="border-t border-[#E2E8F0] pt-8 text-center">
            <p className="text-[#6B7A99]">
              © 2024 Pass Your License. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
