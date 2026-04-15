import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, ArrowLeft, Check } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'3months' | '6months' | '12months'>('6months');
  const { register } = useAuth();
  const navigate = useNavigate();

  const plans = [
    { id: '3months', name: '3 أشهر', price: 149, originalPrice: 229 },
    { id: '6months', name: '6 أشهر', price: 249, originalPrice: 349, popular: true },
    { id: '12months', name: '12 شهر', price: 369, originalPrice: 499 },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      toast.error('كلمات المرور غير متطابقة');
      return;
    }
    
    setIsLoading(true);
    
    try {
      const success = await register(name, email, password);
      if (success) {
        toast.success('تم إنشاء الحساب بنجاح!');
        navigate('/dashboard');
      } else {
        toast.error('حدث خطأ أثناء إنشاء الحساب');
      }
    } catch (error) {
      toast.error('حدث خطأ أثناء إنشاء الحساب');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F8FA] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="text-2xl font-bold text-[#1A2B4C]">
            Pass Your License
          </Link>
          <p className="mt-2 text-[#6B7A99]">إنشاء حساب جديد</p>
        </div>

        {/* Register Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[#1A2B4C] mb-2">
                الاسم الكامل
              </label>
              <div className="relative">
                <User className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7A99]" />
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pr-10 pl-4 py-3 border border-[#E2E8F0] rounded-xl input-focus text-right"
                  placeholder="أدخل اسمك الكامل"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#1A2B4C] mb-2">
                البريد الإلكتروني
              </label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7A99]" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pr-10 pl-4 py-3 border border-[#E2E8F0] rounded-xl input-focus text-right"
                  placeholder="أدخل بريدك الإلكتروني"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[#1A2B4C] mb-2">
                كلمة المرور
              </label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7A99]" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pr-10 pl-12 py-3 border border-[#E2E8F0] rounded-xl input-focus text-right"
                  placeholder="أدخل كلمة المرور"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7A99] hover:text-[#1A2B4C]"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-[#1A2B4C] mb-2">
                تأكيد كلمة المرور
              </label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7A99]" />
                <input
                  id="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pr-10 pl-4 py-3 border border-[#E2E8F0] rounded-xl input-focus text-right"
                  placeholder="أعد إدخال كلمة المرور"
                  required
                />
              </div>
            </div>

            {/* Plan Selection */}
            <div>
              <label className="block text-sm font-medium text-[#1A2B4C] mb-3">
                اختر خطتك
              </label>
              <div className="grid grid-cols-3 gap-3">
                {plans.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlan(plan.id as typeof selectedPlan)}
                    className={`relative p-4 border-2 rounded-xl text-center transition-all ${
                      selectedPlan === plan.id
                        ? 'border-[#2E6BFF] bg-[#EAF2FF]'
                        : 'border-[#E2E8F0] hover:border-[#2E6BFF]/50'
                    }`}
                  >
                    {plan.popular && (
                      <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-[#2E6BFF] text-white text-xs px-2 py-0.5 rounded-full">
                        الأفضل
                      </span>
                    )}
                    <p className="font-semibold text-[#1A2B4C]">{plan.name}</p>
                    <p className="text-[#2E6BFF] font-bold">{plan.price}₪</p>
                    <p className="text-xs text-[#6B7A99] line-through">{plan.originalPrice}₪</p>
                    {selectedPlan === plan.id && (
                      <div className="absolute top-2 right-2 w-5 h-5 bg-[#2E6BFF] rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  جاري إنشاء الحساب...
                </span>
              ) : (
                'إنشاء حساب'
              )}
            </button>
          </form>
        </div>

        {/* Login Link */}
        <p className="mt-6 text-center text-[#6B7A99]">
          لديك حساب بالفعل؟{' '}
          <Link to="/login" className="text-[#2E6BFF] font-semibold hover:underline">
            تسجيل الدخول
          </Link>
        </p>

        {/* Back to Home */}
        <Link 
          to="/" 
          className="mt-4 flex items-center justify-center gap-2 text-[#6B7A99] hover:text-[#1A2B4C]"
        >
          <ArrowLeft className="w-4 h-4" />
          العودة للرئيسية
        </Link>
      </div>
    </div>
  );
}
