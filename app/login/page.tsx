"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/features/auth/authStore";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import {
  Cpu,
  Danger,
  TickCircle,
  Mobile,
  Sms,
  Lock,
  Crown,
  User,
  Key,
} from "iconsax-react";

type AuthMode = "login" | "register" | "forgot";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t, i18n } = useTranslation();
  const isFa = (i18n.language || "fa").startsWith("fa");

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
      setErrorMessage(isFa ? "لطفاً شماره موبایل معتبر وارد کنید (مثال: 09123456789)" : "Please enter a valid mobile number (e.g. 09123456789)");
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
      setErrorMessage(isFa ? "لطفاً کد تایید ۵ رقمی دریافتی را کامل وارد نمایید." : "Please enter the full 5-digit verification code.");
      return;
    }

    const ok = await loginWithOtp(phone, fullCode);
    if (ok) {
      router.push(redirectPath);
    } else {
      setErrorMessage(isFa ? "کد تایید اشتباه است یا منقضی شده است." : "Verification code is incorrect or has expired.");
    }
  };

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!emailOrUser) {
      setErrorMessage(isFa ? "لطفاً ایمیل یا نام کاربری خود را وارد کنید." : "Please enter your email or username.");
      return;
    }
    if (!password) {
      setErrorMessage(isFa ? "لطفاً کلمه عبور را وارد کنید." : "Please enter your password.");
      return;
    }

    const ok = await loginWithPassword(emailOrUser, password);
    if (ok) {
      router.push(redirectPath);
    } else {
      setErrorMessage(isFa ? "اطلاعات کاربری یا رمز عبور نامعتبر است." : "Invalid credentials or password.");
    }
  };

  // Localize backend messages from auth store
  const localizeAuthMsg = (msg: string | undefined, defaultFa: string, defaultEn: string) => {
    if (!msg) return isFa ? defaultFa : defaultEn;
    if (isFa) return msg;
    if (msg.includes("معتبر وارد نمایید")) return "Please enter a valid full name.";
    if (msg.includes("حداقل یک راه ارتباطی")) return "Please enter at least one contact method (phone or email).";
    if (msg.includes("حداقل شامل ۶ کاراکتر")) return "Password must be at least 6 characters.";
    if (msg.includes("شماره موبایل قبلاً")) return "This phone number is already registered.";
    if (msg.includes("آدرس ایمیل قبلاً")) return "This email is already registered.";
    if (msg.includes("کد بازیابی با موفقیت به")) {
      const target = msg.replace("کد بازیابی با موفقیت به ", "").replace(" ارسال شد.", "");
      return `Recovery code was successfully sent to ${target}.`;
    }
    if (msg.includes("کد بازیابی به")) {
      return msg.replace("کد بازیابی به ", "Recovery code sent to ").replace("ارسال شد (کد آزمایشی: 12345).", "(demo code: 12345).");
    }
    if (msg.includes("کد تایید وارد شده نامعتبر است")) return "The verification code entered is invalid.";
    return msg;
  };

  // Handle Registration
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!regName.trim()) {
      setErrorMessage(isFa ? "لطفاً نام و نام خانوادگی خود را وارد کنید." : "Please enter your full name.");
      return;
    }
    if (!regPhone && !regEmail) {
      setErrorMessage(isFa ? "لطفاً شماره تلفن همراه یا آدرس ایمیل را وارد نمایید." : "Please enter your phone number or email.");
      return;
    }
    if (!regPassword || regPassword.length < 6) {
      setErrorMessage(isFa ? "رمز عبور باید حداقل ۶ رقم یا کاراکتر باشد." : "Password must be at least 6 characters.");
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setErrorMessage(isFa ? "رمز عبور و تکرار آن یکسان نیستند." : "Passwords do not match.");
      return;
    }
    if (!regTermsAccepted) {
      setErrorMessage(isFa ? "پذیرش قوانین و مقررات الزامی است." : "You must agree to the Terms of Service.");
      return;
    }

    const result = await register({
      name: regName,
      phone: regPhone ? toEnglishDigit(regPhone) : undefined,
      email: regEmail,
      password: regPassword,
    });

    if (result.success) {
      setSuccessMessage(isFa ? "حساب کاربری با موفقیت ساخته شد! در حال انتقال..." : "Account created successfully! Redirecting...");
      setTimeout(() => {
        router.push(redirectPath);
      }, 1000);
    } else {
      setErrorMessage(localizeAuthMsg(result.message, "خطا در ثبت نام. لطفاً مجدداً تلاش نمایید.", "Registration failed. Please try again."));
    }
  };

  // Handle Forgot Password - Step 1: Send OTP
  const handleForgotRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!forgotIdentifier.trim()) {
      setErrorMessage(isFa ? "لطفاً شماره تلفن همراه یا آدرس ایمیل خود را وارد کنید." : "Please enter your phone number or email.");
      return;
    }

    const result = await sendPasswordResetOtp(forgotIdentifier.trim());
    if (result.success) {
      setSuccessMessage(localizeAuthMsg(result.message, "کد تایید ۵ رقمی ارسال شد.", "5-digit recovery code sent."));
      setForgotStep("reset");
    } else {
      setErrorMessage(localizeAuthMsg(result.message, "خطا در ارسال کد تایید.", "Failed to send verification code."));
    }
  };

  // Handle Forgot Password - Step 2: Set New Password
  const handleForgotReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const code = forgotOtpDigits.join("");
    if (code.length < 4) {
      setErrorMessage(isFa ? "لطفاً کد تایید ۵ رقمی را کامل وارد نمایید." : "Please enter the full 5-digit verification code.");
      return;
    }
    if (!newPassword || newPassword.length < 6) {
      setErrorMessage(isFa ? "رمز عبور جدید باید حداقل ۶ کاراکتر باشد." : "New password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setErrorMessage(isFa ? "رمز عبور جدید و تکرار آن با یکدیگر مطابقت ندارند." : "New password and confirmation do not match.");
      return;
    }

    const result = await resetPassword(forgotIdentifier.trim(), code, newPassword);
    if (result.success) {
      setSuccessMessage(isFa ? "رمز عبور شما با موفقیت تغییر یافت! اکنون می‌توانید وارد شوید." : "Password reset successfully! You may now sign in.");
      setTimeout(() => {
        setMode("login");
        setAuthMethod("password");
        setEmailOrUser(forgotIdentifier.trim());
        setPassword(newPassword);
        setForgotStep("request");
        setSuccessMessage(null);
      }, 1600);
    } else {
      setErrorMessage(localizeAuthMsg(result.message, "خطا در ثبت رمز عبور جدید.", "Error setting new password."));
    }
  };

  const switchMode = (newMode: AuthMode) => {
    setMode(newMode);
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  return (
    <div className="login-page-wrapper" dir={isFa ? "rtl" : "ltr"}>
      {/* Background Ambient Glow */}
      <div className="login-ambient-blob blob-1"></div>
      <div className="login-ambient-blob blob-2"></div>

      <div className="login-container-card">
        {/* Top Language Switcher bar */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 12 }}>
          <LanguageSwitcher />
        </div>

        {/* Brand header */}
        <div className="login-brand-area">
          <div className="login-brand-badge">
            <Cpu size="28" color="#818cf8" variant="Bold" />
          </div>
          <h1 className="login-title">
            {mode === "login" && (isFa ? "ورود به سامانه هوش مصنوعی پارسی" : "Sign in to AI Platform")}
            {mode === "register" && (isFa ? "ثبت‌نام در سامانه هوش مصنوعی" : "Create your Account")}
            {mode === "forgot" && (isFa ? "بازیابی کلمه عبور" : "Password Recovery")}
          </h1>
          <p className="login-subtitle">
            {mode === "login" && (isFa ? "دسترسی امن به مدل‌های درنا، مارال، سینا و آوا" : "Secure access to Dorna, Maral, Sina & Ava models")}
            {mode === "register" && (isFa ? "شروع تجربه چت هوشمند با ۳۰۰K توکن هدیه اولیه" : "Start chatting with 300K initial gift tokens")}
            {mode === "forgot" && (isFa ? "بازنشانی امن رمز عبور با تایید هویت دو مرحله‌ای" : "Secure recovery with 2-step verification code")}
          </p>
        </div>

        {/* Global Success / Error Alerts */}
        {errorMessage && (
          <div className="login-error-alert">
            <Danger size="18" color="#ef4444" variant="Bulk" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="login-success-alert">
            <TickCircle size="18" color="#10b981" variant="Bold" />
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
                {isFa ? "ورود با پیامک (OTP)" : "SMS Login (OTP)"}
              </button>
              <button
                type="button"
                className={`auth-tab-item ${authMethod === "password" ? "active" : ""}`}
                onClick={() => {
                  setAuthMethod("password");
                  setErrorMessage(null);
                }}
              >
                {isFa ? "ورود با رمز عبور" : "Password Login"}
              </button>
            </div>

            {/* Subform 1A: OTP Flow */}
            {authMethod === "otp" && (
              <>
                {otpStep === "phone" ? (
                  <form onSubmit={handleSendOtp} className="login-form">
                    <div className="login-input-group">
                      <label htmlFor="phone-input">{isFa ? "شماره تلفن همراه:" : "Mobile Number:"}</label>
                      <div className="input-with-icon">
                        <span className="input-icon">
                          <Mobile size="18" color="#94a3b8" variant="Bulk" />
                        </span>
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
                      <small className="input-tip">
                        {isFa
                          ? "کد تایید ۵ رقمی به این شماره ارسال خواهد شد."
                          : "A 5-digit verification code will be sent to this number."}
                      </small>
                    </div>

                    <button type="submit" className="login-submit-btn" disabled={isLoading}>
                      {isLoading
                        ? isFa
                          ? "در حال ارسال پیامک..."
                          : "Sending SMS..."
                        : isFa
                        ? "دریافت کد تایید یکبار مصرف"
                        : "Send Verification Code"}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOtp} className="login-form">
                    <div className="login-input-group">
                      <div className="otp-phone-header">
                        <span>{isFa ? `کد ارسال‌شده به ${phone}` : `Code sent to ${phone}`}</span>
                        <button
                          type="button"
                          className="edit-phone-btn"
                          onClick={() => setOtpStep("phone")}
                        >
                          {isFa ? "ویرایش شماره" : "Edit Number"}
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
                            aria-label={`OTP Digit ${idx + 1}`}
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
                            {isFa ? "ارسال مجدد کد پیامکی" : "Resend Verification Code"}
                          </button>
                        ) : (
                          <span className="resend-timer-text">
                            {isFa
                              ? `ارسال مجدد تا ${timer} ثانیه دیگر`
                              : `Resend available in ${timer}s`}
                          </span>
                        )}
                      </div>
                    </div>

                    <button type="submit" className="login-submit-btn" disabled={isLoading}>
                      {isLoading
                        ? isFa
                          ? "در حال تایید..."
                          : "Verifying..."
                        : isFa
                        ? "ورود به حساب کاربری"
                        : "Verify & Sign In"}
                    </button>
                  </form>
                )}
              </>
            )}

            {/* Subform 1B: Password Flow */}
            {authMethod === "password" && (
              <form onSubmit={handlePasswordLogin} className="login-form">
                <div className="login-input-group">
                  <label>{isFa ? "ایمیل یا شماره همراه:" : "Email or Phone Number:"}</label>
                  <div className="input-with-icon">
                    <span className="input-icon">
                      <Sms size="18" color="#94a3b8" variant="Bulk" />
                    </span>
                    <input
                      type="text"
                      placeholder={isFa ? "admin@chatai.ir یا 09123456789" : "admin@chatai.ir or 09123456789"}
                      value={emailOrUser}
                      onChange={(e) => setEmailOrUser(e.target.value)}
                      className="login-input dir-ltr"
                    />
                  </div>
                </div>

                <div className="login-input-group">
                  <div className="otp-phone-header">
                    <label>{isFa ? "رمز عبور:" : "Password:"}</label>
                    <button
                      type="button"
                      className="edit-phone-btn"
                      onClick={() => {
                        setForgotIdentifier(emailOrUser);
                        switchMode("forgot");
                      }}
                    >
                      {isFa ? "فراموشی رمز عبور؟" : "Forgot Password?"}
                    </button>
                  </div>
                  <div className="input-with-icon">
                    <span className="input-icon">
                      <Lock size="18" color="#94a3b8" variant="Bulk" />
                    </span>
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
                  {isLoading
                    ? isFa
                      ? "در حال بررسی..."
                      : "Verifying..."
                    : isFa
                    ? "ورود با گذرواژه"
                    : "Sign In with Password"}
                </button>
              </form>
            )}

            {/* Mode Switcher: Go to Register */}
            <div className="auth-footer-prompt">
              <span>{isFa ? "کاربر جدید هستید؟" : "New to ChatAiBase?"}</span>
              <button
                type="button"
                className="auth-link-button"
                onClick={() => switchMode("register")}
              >
                {isFa ? "ثبت‌نام و ایجاد حساب کاربری" : "Create an Account"}
              </button>
            </div>

            {/* Divider */}
            <div className="login-divider">
              <span>{isFa ? "یا ورود سریع آزمایشی" : "Or Quick Demo Sign In"}</span>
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
                <span className="btn-icon">
                  <Crown size="22" color="#f59e0b" variant="Bulk" />
                </span>
                <div className="btn-text-wrap">
                  <span className="btn-main">
                    {isFa ? "ورود سریع به عنوان مدیر کل" : "Quick Sign In as Super Admin"}
                  </span>
                  <span className="btn-sub">
                    {isFa ? "دسترسی به پنل ادمین و تنظیمات" : "Access Admin Panel & LLM Settings"}
                  </span>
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
                <span className="btn-icon">
                  <User size="22" color="#818cf8" variant="Bulk" />
                </span>
                <div className="btn-text-wrap">
                  <span className="btn-main">
                    {isFa ? "ورود سریع به عنوان کاربر عادی" : "Quick Sign In as Demo User"}
                  </span>
                  <span className="btn-sub">
                    {isFa ? "پلن حرفه‌ای Pro با ۳۰۰K توکن" : "Pro Plan with 300K Tokens"}
                  </span>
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
              <label>{isFa ? "نام و نام خانوادگی:" : "Full Name:"}</label>
              <div className="input-with-icon">
                <span className="input-icon">
                  <User size="18" color="#94a3b8" variant="Bulk" />
                </span>
                <input
                  type="text"
                  placeholder={isFa ? "مثلاً: سارا نوری" : "e.g. Sara Nouri"}
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="login-input"
                  autoFocus
                />
              </div>
            </div>

            <div className="login-row-2col">
              <div className="login-input-group">
                <label>{isFa ? "شماره تلفن همراه:" : "Mobile Number:"}</label>
                <input
                  type="tel"
                  placeholder="0912..."
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  className="login-input dir-ltr"
                />
              </div>
              <div className="login-input-group">
                <label>{isFa ? "ایمیل (اختیاری):" : "Email (Optional):"}</label>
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
                <label>{isFa ? "رمز عبور (حداقل ۶ کاراکتر):" : "Password (min 6 chars):"}</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="login-input dir-ltr"
                />
              </div>
              <div className="login-input-group">
                <label>{isFa ? "تکرار رمز عبور:" : "Confirm Password:"}</label>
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
                <span>
                  {isFa
                    ? "شرایط و قوانین استفاده از سامانه هوش مصنوعی را می‌پذیرم."
                    : "I accept the Terms of Service & Privacy Policy."}
                </span>
              </label>
            </div>

            <button type="submit" className="login-submit-btn" disabled={isLoading}>
              {isLoading
                ? isFa
                  ? "در حال ثبت‌نام..."
                  : "Registering..."
                : isFa
                ? "ایجاد حساب کاربری و ورود"
                : "Create Account & Sign In"}
            </button>

            <div className="auth-footer-prompt">
              <span>{isFa ? "قبلاً ثبت‌نام کرده‌اید؟" : "Already registered?"}</span>
              <button
                type="button"
                className="auth-link-button"
                onClick={() => switchMode("login")}
              >
                {isFa ? "ورود به حساب کاربری" : "Sign In to Account"}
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
                  <label>{isFa ? "شماره تلفن همراه یا ایمیل ثبت‌شده:" : "Registered Phone or Email:"}</label>
                  <div className="input-with-icon">
                    <span className="input-icon">
                      <Key size="18" color="#94a3b8" variant="Bulk" />
                    </span>
                    <input
                      type="text"
                      placeholder={isFa ? "09123456789 یا email@domain.com" : "09123456789 or email@domain.com"}
                      value={forgotIdentifier}
                      onChange={(e) => setForgotIdentifier(e.target.value)}
                      className="login-input dir-ltr"
                      autoFocus
                    />
                  </div>
                  <small className="input-tip">
                    {isFa
                      ? "کد یکبار مصرف ۵ رقمی بازیابی رمز به این آدرس ارسال خواهد شد."
                      : "A 5-digit verification code will be sent to this destination."}
                  </small>
                </div>

                <button type="submit" className="login-submit-btn" disabled={isLoading}>
                  {isLoading
                    ? isFa
                      ? "در حال ارسال کد..."
                      : "Sending code..."
                    : isFa
                    ? "ارسال کد بازیابی ۵ رقمی"
                    : "Send 5-Digit Recovery Code"}
                </button>

                <div className="auth-footer-prompt">
                  <button
                    type="button"
                    className="auth-link-button"
                    onClick={() => switchMode("login")}
                  >
                    {isFa ? "← بازگشت به صفحه ورود" : "← Back to Sign In"}
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleForgotReset} className="login-form">
                <div className="login-input-group">
                  <div className="otp-phone-header">
                    <span>
                      {isFa
                        ? `کد بازیابی ۵ رقمی برای: ${forgotIdentifier}`
                        : `5-digit recovery code for: ${forgotIdentifier}`}
                    </span>
                    <button
                      type="button"
                      className="edit-phone-btn"
                      onClick={() => setForgotStep("request")}
                    >
                      {isFa ? "ویرایش" : "Edit"}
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
                        aria-label={`Recovery Digit ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="login-input-group">
                  <label>{isFa ? "رمز عبور جدید:" : "New Password:"}</label>
                  <input
                    type="password"
                    placeholder={isFa ? "رمز عبور جدید (حداقل ۶ کاراکتر)" : "New password (min 6 chars)"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="login-input dir-ltr"
                  />
                </div>

                <div className="login-input-group">
                  <label>{isFa ? "تکرار رمز عبور جدید:" : "Confirm New Password:"}</label>
                  <input
                    type="password"
                    placeholder={isFa ? "تکرار رمز عبور جدید" : "Repeat new password"}
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    className="login-input dir-ltr"
                  />
                </div>

                <button type="submit" className="login-submit-btn" disabled={isLoading}>
                  {isLoading
                    ? isFa
                      ? "در حال تغییر رمز..."
                      : "Saving..."
                    : isFa
                    ? "ثبت رمز جدید و ورود"
                    : "Save Password & Sign In"}
                </button>

                <div className="auth-footer-prompt">
                  <button
                    type="button"
                    className="auth-link-button"
                    onClick={() => switchMode("login")}
                  >
                    {isFa ? "انصراف و بازگشت به ورود" : "Cancel & Return to Sign In"}
                  </button>
                </div>
              </form>
            )}
          </>
        )}

        {/* Footer Links */}
        <div className="login-card-footer">
          <Link href={redirectPath} className="back-link">
            {isFa ? "ادامه به عنوان مهمان بدون ورود ←" : "Continue as guest without sign-in →"}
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
