"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/features/auth/authStore";

type AuthMode = "login" | "register" | "forgot";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const {
    loginWithOtp,
    loginWithPassword,
    register,
    sendPasswordResetOtp,
    resetPassword,
    quickLoginAsAdmin,
    quickLoginAsUser,
    isAuthenticated,
    isLoading,
  } = useAuthStore();

  const [mode, setMode] = useState<AuthMode>("login");
  const [authMethod, setAuthMethod] = useState<"otp" | "password">("otp");

  // Notifications
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [redirectPath, setRedirectPath] = useState("/chat");

  // Login: OTP Form State
  const [otpStep, setOtpStep] = useState<"phone" | "code">("phone");
  const [phone, setPhone] = useState("09123456789");
  const [otpDigits, setOtpDigits] = useState<string[]>(["", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  // Login: Password Form State
  const [emailOrUser, setEmailOrUser] = useState("admin@chatai.ir");
  const [password, setPassword] = useState("123456");

  // Register Form State
  const [regName, setRegName] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [regTermsAccepted, setRegTermsAccepted] = useState(true);

  // Forgot Password Form State
  const [forgotStep, setForgotStep] = useState<"request" | "reset">("request");
  const [forgotIdentifier, setForgotIdentifier] = useState("");
  const [forgotOtpDigits, setForgotOtpDigits] = useState<string[]>(["", "", "", "", ""]);
  const forgotInputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  // Initialize mode and redirect from query parameters
  useEffect(() => {
    const qMode = searchParams?.get("mode");
    if (qMode === "register" || qMode === "forgot" || qMode === "login") {
      setMode(qMode);
    }
    const r = searchParams?.get("redirect");
    if (r) setRedirectPath(r);
  }, [searchParams]);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push(redirectPath);
    }
  }, [isAuthenticated, redirectPath, router]);

  // Auto focus first OTP input when moving to OTP code step
  useEffect(() => {
    if (otpStep === "code" && mode === "login" && authMethod === "otp") {
      setOtpDigits(["", "", "", "", ""]);
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    }
  }, [otpStep, mode, authMethod]);

  // Auto focus forgot OTP input
  useEffect(() => {
    if (forgotStep === "reset" && mode === "forgot") {
      setForgotOtpDigits(["", "", "", "", ""]);
      setTimeout(() => {
        forgotInputRefs.current[0]?.focus();
      }, 100);
    }
  }, [forgotStep, mode]);

  // Timer for login OTP resend
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (otpStep === "code" && timer > 0) {
      interval = setInterval(() => {
        setTimer((t) => t - 1);
      }, 1000);
    } else if (timer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [otpStep, timer]);

  // Convert Persian/Arabic digits to English digits
  const toEnglishDigit = (str: string) => {
    return str
      .replace(/[۰٠]/g, "0")
      .replace(/[۱١]/g, "1")
      .replace(/[۲٢]/g, "2")
      .replace(/[۳٣]/g, "3")
      .replace(/[۴٤]/g, "4")
      .replace(/[۵٥]/g, "5")
      .replace(/[۶٦]/g, "6")
      .replace(/[۷٧]/g, "7")
      .replace(/[۸٨]/g, "8")
      .replace(/[۹٩]/g, "9");
  };

  // OTP handlers for Login
  const handleDigitChange = (idx: number, val: string) => {
    const clean = toEnglishDigit(val).replace(/\D/g, "");
    if (!clean) {
      const updated = [...otpDigits];
      updated[idx] = "";
      setOtpDigits(updated);
      return;
    }

    if (clean.length > 1) {
      const chars = clean.split("").slice(0, 5);
      const updated = [...otpDigits];
      for (let i = 0; i < chars.length; i++) {
        if (idx + i < 5) updated[idx + i] = chars[i];
      }
      setOtpDigits(updated);
      const nextIdx = Math.min(idx + chars.length, 4);
      inputRefs.current[nextIdx]?.focus();
      return;
    }

    const updated = [...otpDigits];
    updated[idx] = clean;
    setOtpDigits(updated);

    if (idx < 4) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handleDigitKeyDown = (
    idx: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace") {
      if (!otpDigits[idx] && idx > 0) {
        const updated = [...otpDigits];
        updated[idx - 1] = "";
        setOtpDigits(updated);
        inputRefs.current[idx - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft") {
      if (idx > 0) inputRefs.current[idx - 1]?.focus();
    } else if (e.key === "ArrowRight") {
      if (idx < 4) inputRefs.current[idx + 1]?.focus();
    }
  };

  const handlePasteOtp = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text");
    const clean = toEnglishDigit(pasted).replace(/\D/g, "").slice(0, 5);
    if (!clean) return;

    const updated = [...otpDigits];
    for (let i = 0; i < 5; i++) {
      updated[i] = clean[i] || "";
    }
    setOtpDigits(updated);
    const nextIdx = Math.min(clean.length, 4);
    inputRefs.current[nextIdx]?.focus();
  };

  // OTP handlers for Forgot Password
  const handleForgotDigitChange = (idx: number, val: string) => {
    const clean = toEnglishDigit(val).replace(/\D/g, "");
    if (!clean) {
      const updated = [...forgotOtpDigits];
      updated[idx] = "";
      setForgotOtpDigits(updated);
      return;
    }

    if (clean.length > 1) {
      const chars = clean.split("").slice(0, 5);
      const updated = [...forgotOtpDigits];
      for (let i = 0; i < chars.length; i++) {
        if (idx + i < 5) updated[idx + i] = chars[i];
      }
      setForgotOtpDigits(updated);
      const nextIdx = Math.min(idx + chars.length, 4);
      forgotInputRefs.current[nextIdx]?.focus();
      return;
    }

    const updated = [...forgotOtpDigits];
    updated[idx] = clean;
    setForgotOtpDigits(updated);

    if (idx < 4) {
      forgotInputRefs.current[idx + 1]?.focus();
    }
  };

  const handleForgotDigitKeyDown = (
    idx: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace") {
      if (!forgotOtpDigits[idx] && idx > 0) {
        const updated = [...forgotOtpDigits];
        updated[idx - 1] = "";
        setForgotOtpDigits(updated);
        forgotInputRefs.current[idx - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft") {
      if (idx > 0) forgotInputRefs.current[idx - 1]?.focus();
    } else if (e.key === "ArrowRight") {
      if (idx < 4) forgotInputRefs.current[idx + 1]?.focus();
    }
  };

  const handleForgotPasteOtp = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text");
    const clean = toEnglishDigit(pasted).replace(/\D/g, "").slice(0, 5);
    if (!clean) return;

    const updated = [...forgotOtpDigits];
    for (let i = 0; i < 5; i++) {
      updated[i] = clean[i] || "";
    }
    setForgotOtpDigits(updated);
    const nextIdx = Math.min(clean.length, 4);
    forgotInputRefs.current[nextIdx]?.focus();
  };

  // Form Submissions
  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!phone || phone.length < 10) {
      setErrorMessage("لطفاً شماره موبایل معتبر وارد کنید (مثال: 09123456789)");
      return;
    }
    setOtpStep("code");
    setTimer(60);
    setCanResend(false);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const fullCode = otpDigits.join("");
    if (fullCode.length < 4) {
      setErrorMessage("لطفاً کد تایید ۵ رقمی دریافتی را کامل وارد نمایید.");
      return;
    }

    const ok = await loginWithOtp(phone, fullCode);
    if (ok) {
      router.push(redirectPath);
    } else {
      setErrorMessage("کد تایید اشتباه است یا منقضی شده است.");
    }
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!emailOrUser) {
      setErrorMessage("لطفاً ایمیل یا نام کاربری خود را وارد کنید.");
      return;
    }
    if (!password) {
      setErrorMessage("لطفاً کلمه عبور را وارد کنید.");
      return;
    }

    const ok = await loginWithPassword(emailOrUser, password);
    if (ok) {
      router.push(redirectPath);
    } else {
      setErrorMessage("اطلاعات کاربری یا رمز عبور نامعتبر است.");
    }
  };

  // Handle Registration
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!regName.trim()) {
      setErrorMessage("لطفاً نام و نام خانوادگی خود را وارد کنید.");
      return;
    }
    if (!regPhone && !regEmail) {
      setErrorMessage("لطفاً شماره تلفن همراه یا آدرس ایمیل را وارد نمایید.");
      return;
    }
    if (!regPassword || regPassword.length < 6) {
      setErrorMessage("رمز عبور باید حداقل ۶ رقم یا کاراکتر باشد.");
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setErrorMessage("رمز عبور و تکرار آن یکسان نیستند.");
      return;
    }
    if (!regTermsAccepted) {
      setErrorMessage("پذیرش قوانین و مقررات الزامی است.");
      return;
    }

    const result = await register({
      name: regName,
      phone: regPhone ? toEnglishDigit(regPhone) : undefined,
      email: regEmail,
      password: regPassword,
    });

    if (result.success) {
      setSuccessMessage("حساب کاربری با موفقیت ساخته شد! در حال انتقال...");
      setTimeout(() => {
        router.push(redirectPath);
      }, 1000);
    } else {
      setErrorMessage(result.message || "خطا در ثبت نام. لطفاً مجدداً تلاش نمایید.");
    }
  };

  // Handle Forgot Password - Step 1: Send OTP
  const handleForgotRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!forgotIdentifier.trim()) {
      setErrorMessage("لطفاً شماره تلفن همراه یا آدرس ایمیل خود را وارد کنید.");
      return;
    }

    const result = await sendPasswordResetOtp(forgotIdentifier.trim());
    if (result.success) {
      setSuccessMessage(result.message || "کد تایید ۵ رقمی ارسال شد.");
      setForgotStep("reset");
    } else {
      setErrorMessage(result.message || "خطا در ارسال کد تایید.");
    }
  };

  // Handle Forgot Password - Step 2: Set New Password
  const handleForgotReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const code = forgotOtpDigits.join("");
    if (code.length < 4) {
      setErrorMessage("لطفاً کد تایید ۵ رقمی را کامل وارد نمایید.");
      return;
    }
    if (!newPassword || newPassword.length < 6) {
      setErrorMessage("رمز عبور جدید باید حداقل ۶ کاراکتر باشد.");
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setErrorMessage("رمز عبور جدید و تکرار آن با یکدیگر مطابقت ندارند.");
      return;
    }

    const result = await resetPassword(forgotIdentifier.trim(), code, newPassword);
    if (result.success) {
      setSuccessMessage("رمز عبور شما با موفقیت تغییر یافت! اکنون می‌توانید وارد شوید.");
      setTimeout(() => {
        setMode("login");
        setAuthMethod("password");
        setEmailOrUser(forgotIdentifier.trim());
        setPassword(newPassword);
        setForgotStep("request");
        setSuccessMessage(null);
      }, 1600);
    } else {
      setErrorMessage(result.message || "خطا در ثبت رمز عبور جدید.");
    }
  };

  const switchMode = (newMode: AuthMode) => {
    setMode(newMode);
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  return (
    <div className="login-page-wrapper">
      {/* Background Ambient Glow */}
      <div className="login-ambient-blob blob-1"></div>
      <div className="login-ambient-blob blob-2"></div>

      <div className="login-container-card">
        {/* Brand header */}
        <div className="login-brand-area">
          <div className="login-brand-badge">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <h1 className="login-title">
            {mode === "login" && "ورود به سامانه هوش مصنوعی پارسی"}
            {mode === "register" && "ثبت‌نام در سامانه هوش مصنوعی"}
            {mode === "forgot" && "بازیابی کلمه عبور"}
          </h1>
          <p className="login-subtitle">
            {mode === "login" && "دسترسی امن به مدل‌های درنا، مارال، سینا و آوا"}
            {mode === "register" && "شروع تجربه چت هوشمند با ۳۰۰K توکن هدیه اولیه"}
            {mode === "forgot" && "بازنشانی امن رمز عبور با تایید هویت دو مرحله‌ای"}
          </p>
        </div>

        {/* Global Success / Error Alerts */}
        {errorMessage && (
          <div className="login-error-alert">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="login-success-alert">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span>{successMessage}</span>
          </div>
        )}

        {/* ========================================================= */}
        {/* MODE 1: LOGIN                                             */}
        {/* ========================================================= */}
        {mode === "login" && (
          <>
            {/* Method Toggle: OTP vs Password */}
            <div className="auth-tab-switch">
              <button
                type="button"
                className={`auth-tab-item ${authMethod === "otp" ? "active" : ""}`}
                onClick={() => {
                  setAuthMethod("otp");
                  setErrorMessage(null);
                }}
              >
                ورود با پیامک (OTP)
              </button>
              <button
                type="button"
                className={`auth-tab-item ${authMethod === "password" ? "active" : ""}`}
                onClick={() => {
                  setAuthMethod("password");
                  setErrorMessage(null);
                }}
              >
                ورود با رمز عبور
              </button>
            </div>

            {/* Subform 1A: OTP Flow */}
            {authMethod === "otp" && (
              <>
                {otpStep === "phone" ? (
                  <form onSubmit={handleSendOtp} className="login-form">
                    <div className="login-input-group">
                      <label htmlFor="phone-input">شماره تلفن همراه:</label>
                      <div className="input-with-icon">
                        <span className="input-icon">📱</span>
                        <input
                          id="phone-input"
                          type="tel"
                          placeholder="09123456789"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="login-input dir-ltr"
                          autoFocus
                        />
                      </div>
                      <small className="input-tip">کد تایید ۵ رقمی به این شماره ارسال خواهد شد.</small>
                    </div>

                    <button type="submit" className="login-submit-btn" disabled={isLoading}>
                      {isLoading ? "در حال ارسال پیامک..." : "دریافت کد تایید یکبار مصرف"}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOtp} className="login-form">
                    <div className="login-input-group">
                      <div className="otp-phone-header">
                        <span>کد ارسال‌شده به {phone}</span>
                        <button
                          type="button"
                          className="edit-phone-btn"
                          onClick={() => setOtpStep("phone")}
                        >
                          ویرایش شماره
                        </button>
                      </div>
                      <div className="otp-boxes-wrapper" dir="ltr" onPaste={handlePasteOtp}>
                        {otpDigits.map((digit, idx) => (
                          <input
                            key={idx}
                            ref={(el) => {
                              inputRefs.current[idx] = el;
                            }}
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleDigitChange(idx, e.target.value)}
                            onKeyDown={(e) => handleDigitKeyDown(idx, e)}
                            onFocus={(e) => e.target.select()}
                            className={`otp-digit-box ${digit ? "filled" : ""}`}
                            aria-label={`کد تایید رقم ${idx + 1}`}
                          />
                        ))}
                      </div>
                      <div className="resend-otp-row">
                        {canResend ? (
                          <button
                            type="button"
                            className="resend-active-btn"
                            onClick={() => {
                              setTimer(60);
                              setCanResend(false);
                            }}
                          >
                            ارسال مجدد کد پیامکی
                          </button>
                        ) : (
                          <span className="resend-timer-text">
                            ارسال مجدد تا {timer} ثانیه دیگر
                          </span>
                        )}
                      </div>
                    </div>

                    <button type="submit" className="login-submit-btn" disabled={isLoading}>
                      {isLoading ? "در حال تایید..." : "ورود به حساب کاربری"}
                    </button>
                  </form>
                )}
              </>
            )}

            {/* Subform 1B: Password Flow */}
            {authMethod === "password" && (
              <form onSubmit={handlePasswordLogin} className="login-form">
                <div className="login-input-group">
                  <label>ایمیل یا شماره همراه:</label>
                  <div className="input-with-icon">
                    <span className="input-icon">👤</span>
                    <input
                      type="text"
                      placeholder="admin@chatai.ir یا 09123456789"
                      value={emailOrUser}
                      onChange={(e) => setEmailOrUser(e.target.value)}
                      className="login-input dir-ltr"
                    />
                  </div>
                </div>

                <div className="login-input-group">
                  <div className="otp-phone-header">
                    <label>رمز عبور:</label>
                    <button
                      type="button"
                      className="edit-phone-btn"
                      onClick={() => {
                        setForgotIdentifier(emailOrUser);
                        switchMode("forgot");
                      }}
                    >
                      فراموشی رمز عبور؟
                    </button>
                  </div>
                  <div className="input-with-icon">
                    <span className="input-icon">🔒</span>
                    <input
                      type="password"
                      placeholder="••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="login-input dir-ltr"
                    />
                  </div>
                </div>

                <button type="submit" className="login-submit-btn" disabled={isLoading}>
                  {isLoading ? "در حال بررسی..." : "ورود با گذرواژه"}
                </button>
              </form>
            )}

            {/* Mode Switcher: Go to Register */}
            <div className="auth-footer-prompt">
              <span>کاربر جدید هستید؟</span>
              <button
                type="button"
                className="auth-link-button"
                onClick={() => switchMode("register")}
              >
                ثبت‌نام و ایجاد حساب کاربری
              </button>
            </div>

            {/* Divider */}
            <div className="login-divider">
              <span>یا ورود سریع آزمایشی</span>
            </div>

            {/* Quick Demo Logins */}
            <div className="quick-login-grid">
              <button
                type="button"
                className="quick-login-btn admin-badge-btn"
                onClick={() => {
                  quickLoginAsAdmin();
                  router.push("/admin");
                }}
              >
                <span className="btn-icon">👑</span>
                <div className="btn-text-wrap">
                  <span className="btn-main">ورود سریع به عنوان مدیر کل</span>
                  <span className="btn-sub">دسترسی به پنل ادمین و تنظیمات</span>
                </div>
              </button>

              <button
                type="button"
                className="quick-login-btn user-badge-btn"
                onClick={() => {
                  quickLoginAsUser();
                  router.push(redirectPath);
                }}
              >
                <span className="btn-icon">👤</span>
                <div className="btn-text-wrap">
                  <span className="btn-main">ورود سریع به عنوان کاربر عادی</span>
                  <span className="btn-sub">پلن حرفه‌ای Pro با ۳۰۰K توکن</span>
                </div>
              </button>
            </div>
          </>
        )}

        {/* ========================================================= */}
        {/* MODE 2: REGISTER                                          */}
        {/* ========================================================= */}
        {mode === "register" && (
          <form onSubmit={handleRegisterSubmit} className="login-form">
            <div className="login-input-group">
              <label>نام و نام خانوادگی:</label>
              <div className="input-with-icon">
                <span className="input-icon">👤</span>
                <input
                  type="text"
                  placeholder="مثلاً: سارا نوری"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="login-input"
                  autoFocus
                />
              </div>
            </div>

            <div className="login-row-2col">
              <div className="login-input-group">
                <label>شماره تلفن همراه:</label>
                <input
                  type="tel"
                  placeholder="0912..."
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  className="login-input dir-ltr"
                />
              </div>
              <div className="login-input-group">
                <label>ایمیل (اختیاری):</label>
                <input
                  type="email"
                  placeholder="user@example.com"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="login-input dir-ltr"
                />
              </div>
            </div>

            <div className="login-row-2col">
              <div className="login-input-group">
                <label>رمز عبور (حداقل ۶ کاراکتر):</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="login-input dir-ltr"
                />
              </div>
              <div className="login-input-group">
                <label>تکرار رمز عبور:</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={regConfirmPassword}
                  onChange={(e) => setRegConfirmPassword(e.target.value)}
                  className="login-input dir-ltr"
                />
              </div>
            </div>

            <div className="login-terms-row">
              <label className="terms-checkbox-label">
                <input
                  type="checkbox"
                  checked={regTermsAccepted}
                  onChange={(e) => setRegTermsAccepted(e.target.checked)}
                />
                <span>شرایط و قوانین استفاده از سامانه هوش مصنوعی را می‌پذیرم.</span>
              </label>
            </div>

            <button type="submit" className="login-submit-btn" disabled={isLoading}>
              {isLoading ? "در حال ثبت‌نام..." : "ایجاد حساب کاربری و ورود"}
            </button>

            <div className="auth-footer-prompt">
              <span>قبلاً ثبت‌نام کرده‌اید؟</span>
              <button
                type="button"
                className="auth-link-button"
                onClick={() => switchMode("login")}
              >
                ورود به حساب کاربری
              </button>
            </div>
          </form>
        )}

        {/* ========================================================= */}
        {/* MODE 3: FORGOT PASSWORD                                   */}
        {/* ========================================================= */}
        {mode === "forgot" && (
          <>
            {forgotStep === "request" ? (
              <form onSubmit={handleForgotRequest} className="login-form">
                <div className="login-input-group">
                  <label>شماره تلفن همراه یا ایمیل ثبت‌شده:</label>
                  <div className="input-with-icon">
                    <span className="input-icon">🔑</span>
                    <input
                      type="text"
                      placeholder="09123456789 یا email@domain.com"
                      value={forgotIdentifier}
                      onChange={(e) => setForgotIdentifier(e.target.value)}
                      className="login-input dir-ltr"
                      autoFocus
                    />
                  </div>
                  <small className="input-tip">
                    کد یکبار مصرف ۵ رقمی بازیابی رمز به این آدرس ارسال خواهد شد.
                  </small>
                </div>

                <button type="submit" className="login-submit-btn" disabled={isLoading}>
                  {isLoading ? "در حال ارسال کد..." : "ارسال کد بازیابی ۵ رقمی"}
                </button>

                <div className="auth-footer-prompt">
                  <button
                    type="button"
                    className="auth-link-button"
                    onClick={() => switchMode("login")}
                  >
                    ← بازگشت به صفحه ورود
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleForgotReset} className="login-form">
                <div className="login-input-group">
                  <div className="otp-phone-header">
                    <span>کد بازیابی ۵ رقمی برای: {forgotIdentifier}</span>
                    <button
                      type="button"
                      className="edit-phone-btn"
                      onClick={() => setForgotStep("request")}
                    >
                      ویرایش
                    </button>
                  </div>
                  <div className="otp-boxes-wrapper" dir="ltr" onPaste={handleForgotPasteOtp}>
                    {forgotOtpDigits.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={(el) => {
                          forgotInputRefs.current[idx] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleForgotDigitChange(idx, e.target.value)}
                        onKeyDown={(e) => handleForgotDigitKeyDown(idx, e)}
                        onFocus={(e) => e.target.select()}
                        className={`otp-digit-box ${digit ? "filled" : ""}`}
                        aria-label={`کد بازیابی رقم ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="login-input-group">
                  <label>رمز عبور جدید:</label>
                  <input
                    type="password"
                    placeholder="رمز عبور جدید (حداقل ۶ کاراکتر)"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="login-input dir-ltr"
                  />
                </div>

                <div className="login-input-group">
                  <label>تکرار رمز عبور جدید:</label>
                  <input
                    type="password"
                    placeholder="تکرار رمز عبور جدید"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    className="login-input dir-ltr"
                  />
                </div>

                <button type="submit" className="login-submit-btn" disabled={isLoading}>
                  {isLoading ? "در حال تغییر رمز..." : "ثبت رمز جدید و ورود"}
                </button>

                <div className="auth-footer-prompt">
                  <button
                    type="button"
                    className="auth-link-button"
                    onClick={() => switchMode("login")}
                  >
                    انصراف و بازگشت به ورود
                  </button>
                </div>
              </form>
            )}
          </>
        )}

        {/* Footer Links */}
        <div className="login-card-footer">
          <Link href={redirectPath} className="back-link">
            ادامه به عنوان مهمان بدون ورود ←
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <React.Suspense fallback={<div className="login-page-wrapper"></div>}>
      <LoginContent />
    </React.Suspense>
  );
}
