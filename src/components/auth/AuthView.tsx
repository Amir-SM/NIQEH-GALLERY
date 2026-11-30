import { Eye, EyeOff, Lock, Mail, Phone, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { MinimalArrowRight } from '@/components/ui/minimal-arrow';
import { NiqehLogo } from '@/components/ui/niqeh-logo';
import { Separator } from '@/components/ui/separator';

interface AuthViewProps {
  initialMode?: 'login' | 'register';
  onLoginSuccess: (identifier: string) => void;
  onRegisterSuccess: (data: {
    fullName: string;
    phone: string;
    email: string;
  }) => void;
  onBackToStore: () => void;
}

export function AuthView({
  initialMode = 'login',
  onLoginSuccess,
  onRegisterSuccess,
  onBackToStore,
}: AuthViewProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [showPassword, setShowPassword] = useState(false);

  // Login fields
  const [loginIdentifier, setLoginIdentifier] = useState('09124829110');
  const [loginPassword, setLoginPassword] = useState('••••••••');

  // Register fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    setMode(initialMode);
    setErrorText('');
  }, [initialMode]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginIdentifier.trim() || !loginPassword.trim()) {
      setErrorText('لطفاً شماره موبایل یا ایمیل و رمز عبور را وارد کنید.');
      return;
    }
    setErrorText('');
    onLoginSuccess(loginIdentifier.trim());
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      setErrorText('تکمیل نام، موبایل و ایمیل الزامی است.');
      return;
    }
    if (password.length < 6) {
      setErrorText('رمز عبور باید حداقل ۶ کاراکتر باشد.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorText('رمز عبور و تکرار آن یکسان نیستند.');
      return;
    }
    setErrorText('');
    onRegisterSuccess({
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
    });
  };

  return (
    <section className="flex min-h-full items-center justify-center bg-transparent py-4 sm:py-8">
      <div className="w-full max-w-[460px]">
        <div className="mb-4">
          <Button
            type="button"
            variant="ghost"
            onClick={onBackToStore}
            className="neu-pill h-9 rounded-full px-4 text-xs font-medium text-slate-700 hover:text-[#B23838] dark:text-slate-300 cursor-pointer"
          >
            <MinimalArrowRight className="h-4 w-4" />
            <span>بازگشت به ویترین فروشگاه</span>
          </Button>
        </div>

        <Card className="neu-card overflow-hidden rounded-[30px] border-0 p-6 ring-0 sm:p-8">
          <div className="mb-5 flex flex-col items-center text-center">
            <NiqehLogo className="h-[18px] w-auto text-[#1D1F27] dark:text-slate-100" />
            <span className="mt-1.5 text-[11px] font-medium text-[#B23838]">
              گالری نیکه
            </span>
            <h1 className="mt-2 text-lg font-extrabold text-[#1D1F27] dark:text-slate-100 sm:text-xl">
              {mode === 'login' ? 'ورود به حساب کاربری' : 'ثبت‌نام در گالری نیکه'}
            </h1>
          </div>

          <div className="flex flex-col justify-center">
            {/* Segmented Mode Switcher */}
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[#E4E9F2] p-1 dark:bg-[#141721]">
              <Button
                type="button"
                variant="ghost"
                aria-pressed={mode === 'login'}
                onClick={() => {
                  setMode('login');
                  setErrorText('');
                }}
                className={`h-9 rounded-xl text-xs font-semibold cursor-pointer ${
                  mode === 'login'
                    ? 'bg-white text-slate-900 shadow-xs hover:bg-white dark:bg-[#262C3E] dark:text-white dark:hover:bg-[#262C3E]'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                ورود به حساب
              </Button>
              <Button
                type="button"
                variant="ghost"
                aria-pressed={mode === 'register'}
                onClick={() => {
                  setMode('register');
                  setErrorText('');
                }}
                className={`h-9 rounded-xl text-xs font-semibold cursor-pointer ${
                  mode === 'register'
                    ? 'bg-white text-slate-900 shadow-xs hover:bg-white dark:bg-[#262C3E] dark:text-white dark:hover:bg-[#262C3E]'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                ثبت‌نام عضو جدید
              </Button>
            </div>

            {errorText && (
              <div
                role="alert"
                className="mt-4 rounded-xl bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-600 dark:text-rose-400"
              >
                {errorText}
              </div>
            )}

            {mode === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="auth-login-id"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    شماره موبایل یا ایمیل
                  </label>
                  <div className="relative">
                    <Phone
                      className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <Input
                      id="auth-login-id"
                      type="text"
                      dir="ltr"
                      autoComplete="username"
                      required
                      value={loginIdentifier}
                      onChange={(e) => setLoginIdentifier(e.target.value)}
                      placeholder="09120000000 یا email@niqeh.ir"
                      className="h-10 rounded-xl border-slate-200 bg-white pr-9 pl-3 text-left placeholder:text-right text-xs text-slate-900 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="auth-login-pass"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    رمز عبور
                  </label>
                  <div className="relative">
                    <Lock
                      className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <Input
                      id="auth-login-pass"
                      type={showPassword ? 'text' : 'password'}
                      dir="ltr"
                      autoComplete="current-password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="h-10 rounded-xl border-slate-200 bg-white pr-9 pl-9 text-left text-xs text-slate-900 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      aria-label={showPassword ? 'پنهان کردن رمز' : 'نمایش رمز'}
                      aria-pressed={showPassword}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="neu-red-btn mt-2 h-11 w-full rounded-full text-xs font-semibold text-white cursor-pointer"
                >
                  ورود به داشبورد کاربر
                </Button>

                <Separator className="my-4 bg-slate-200/70 dark:bg-slate-700/60" />

                <p className="text-center text-xs text-slate-500 dark:text-slate-400">
                  حساب کاربری ندارید؟{' '}
                  <button
                    type="button"
                    onClick={() => setMode('register')}
                    className="font-semibold text-[#B23838] hover:underline cursor-pointer"
                  >
                    ثبت‌نام کنید
                  </button>
                </p>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="mt-5 space-y-3.5">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="reg-name"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      نام و نام خانوادگی
                    </label>
                    <div className="relative">
                      <User
                        className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                        aria-hidden="true"
                      />
                      <Input
                        id="reg-name"
                        type="text"
                        autoComplete="name"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="مثلاً: سارا احمدی"
                        className="h-10 rounded-xl border-slate-200 bg-white pr-9 text-xs text-slate-900 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="reg-phone"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      شماره موبایل
                    </label>
                    <div className="relative">
                      <Phone
                        className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                        aria-hidden="true"
                      />
                      <Input
                        id="reg-phone"
                        type="tel"
                        dir="ltr"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="09120000000"
                        className="h-10 rounded-xl border-slate-200 bg-white pr-9 pl-3 text-left placeholder:text-right tabular-nums text-xs text-slate-900 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-email"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    ایمیل
                  </label>
                  <div className="relative">
                    <Mail
                      className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <Input
                      id="reg-email"
                      type="email"
                      dir="ltr"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="h-10 rounded-xl border-slate-200 bg-white pr-9 pl-3 text-left placeholder:text-right text-xs text-slate-900 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="reg-pass"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      رمز عبور
                    </label>
                    <Input
                      id="reg-pass"
                      type={showPassword ? 'text' : 'password'}
                      dir="ltr"
                      autoComplete="new-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="حداقل ۶ کاراکتر"
                      className="h-10 rounded-xl border-slate-200 bg-white px-3 text-left placeholder:text-right text-xs text-slate-900 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="reg-pass-confirm"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      تکرار رمز عبور
                    </label>
                    <Input
                      id="reg-pass-confirm"
                      type={showPassword ? 'text' : 'password'}
                      dir="ltr"
                      autoComplete="new-password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="تکرار رمز عبور"
                      className="h-10 rounded-xl border-slate-200 bg-white px-3 text-left placeholder:text-right text-xs text-slate-900 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="neu-red-btn mt-2 h-11 w-full rounded-full text-xs font-semibold text-white cursor-pointer"
                >
                  ساخت حساب و ورود به پنل
                </Button>
              </form>
            )}
          </div>
        </Card>
      </div>
    </section>
  );
}
