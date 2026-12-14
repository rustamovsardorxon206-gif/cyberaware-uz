"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {ShieldCheck, Building2, Users, CheckCircle2, KeyRound, ArrowRight, Eye, EyeOff } from "lucide-react";
import { UZ_REGIONS, DEPARTMENTS } from "@/lib/uz-regions";
import { ThemeToggle } from "@/components/ThemeToggle";

interface InviteInfo {
  token: string;
  title: string;
  organizationName: string;
  groupName: string;
  campaignTitle: string | null;
  allowedDomain: string | null;
  remainingSlots: number;
}

export default function InviteRegistrationPage() {
  const params = useParams<{ token: string }>();
  const router = useRouter();
  const [invite, setInvite] = useState<InviteInfo | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2>(1);

  // Step 1 fields (NO passport/PINFL)
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [region, setRegion] = useState("Toshkent shahri");
  const [district, setDistrict] = useState(UZ_REGIONS["Toshkent shahri"][0]);
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [position, setPosition] = useState("");
  const [phone, setPhone] = useState("+998 ");

  // Step 2 fields (Email + Password + OTP)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [devCode, setDevCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`/api/v1/invite/${params.token}`)
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok) setLoadError(d.error || "Havola yaroqsiz");
        else setInvite(d);
      })
      .catch(() => setLoadError("Server bilan aloqa xatoligi"));
  }, [params.token]);

  function handleRegionChange(nextRegion: string) {
    setRegion(nextRegion);
    const list = UZ_REGIONS[nextRegion] || [];
    setDistrict(list[0] || "");
  }

  function passwordStrength(pw: string) {
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score;
  }

  async function handleSendOtp() {
    setError(null);
    if (!email) return setError("Elektron pochta kiriting");
    if (password.length < 8) return setError("Parol kamida 8 ta belgidan iborat bo‘lishi kerak");
    if (password !== confirmPassword) return setError("Parollar mos kelmadi");

    setSubmitting(true);
    try {
      const res = await fetch("/api/v1/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, purpose: "REGISTER" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Kod yuborib bo‘lmadi");
      } else {
        setOtpSent(true);
        if (data.devCode) setDevCode(data.devCode);
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCompleteRegistration(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/v1/auth/register-invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token: params.token,
          firstName,
          lastName,
          birthDate,
          region,
          district,
          department,
          position,
          phone,
          email,
          password,
          otpCode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Ro‘yxatdan o‘tishda xatolik");
      } else {
        router.push(data.redirectUrl || "/learning");
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (loadError) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="cyber-card max-w-md p-8 text-center">
          <ShieldCheck className="mx-auto h-10 w-10 text-rose-500" />
          <h1 className="mt-3 text-lg font-bold">Taklif havolasi faol emas</h1>
          <p className="mt-2 text-sm text-slate-500">{loadError}</p>
        </div>
      </div>
    );
  }

  if (!invite) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-slate-400">
        Yuklanmoqda...
      </div>
    );
  }

  const strength = passwordStrength(password);

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="mx-auto mb-6 flex max-w-2xl items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-6 w-6 text-cyan-500" />
          <span className="font-bold">CyberLearn</span>
        </div>
        <ThemeToggle />
      </div>

      <div className="cyber-card mx-auto max-w-2xl p-6 sm:p-8">
        {/* Organization Banner */}
        <div className="mb-6 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-cyan-600 dark:text-cyan-400">
              <Building2 className="h-4 w-4" />
              {invite.organizationName}
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/20 px-2.5 py-0.5 text-xs font-semibold text-cyan-500">
              <Users className="h-3.5 w-3.5" /> {invite.groupName}
            </span>
          </div>
          {invite.campaignTitle && (
            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
              Biriktirilgan mashg‘ulot: <strong>{invite.campaignTitle}</strong>
            </p>
          )}
        </div>

        {/* Step Indicator */}
        <div className="mb-6 flex items-center gap-3 text-xs font-semibold">
          <div className={`flex items-center gap-2 ${step === 1 ? "text-cyan-500" : "text-emerald-500"}`}>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20">1</span>
            Shaxsiy va ish ma’lumotlari
          </div>
          <div className="h-px flex-1 bg-slate-200 dark:bg-[#1E2D45]" />
          <div className={`flex items-center gap-2 ${step === 2 ? "text-cyan-500" : "text-slate-400"}`}>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 dark:bg-[#1E2D45]">2</span>
            Email va OTP tasdiqlash
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-400">
            {error}
          </div>
        )}

        {step === 1 ? (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-400">Ism *</label>
                <input value={firstName} onChange={(e) => setFirstName(e.target.value)} required className="cyber-input" placeholder="Masalan: Dilshod" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-400">Familiya *</label>
                <input value={lastName} onChange={(e) => setLastName(e.target.value)} required className="cyber-input" placeholder="Masalan: Qodirov" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-400">Tug‘ilgan sana *</label>
                <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} required className="cyber-input" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-400">Telefon raqami *</label>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} required className="cyber-input" placeholder="+998 90 123 45 67" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-400">Viloyat / Shahar *</label>
                <select value={region} onChange={(e) => handleRegionChange(e.target.value)} className="cyber-input">
                  {Object.keys(UZ_REGIONS).map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-400">Tuman / Shahar *</label>
                <select value={district} onChange={(e) => setDistrict(e.target.value)} className="cyber-input">
                  {(UZ_REGIONS[region] || []).map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-400">Bo‘lim *</label>
                <select value={department} onChange={(e) => setDepartment(e.target.value)} className="cyber-input">
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-400">Lavozimingiz *</label>
                <input value={position} onChange={(e) => setPosition(e.target.value)} required className="cyber-input" placeholder="Masalan: Bosh mutaxassis" />
              </div>
            </div>

            <p className="text-[11px] text-slate-500">
              Maxfiylik: Pasport seriyasi, JSHSHIR va uy manzili so‘ralmaydi.
            </p>

            <button
              type="button"
              onClick={() => {
                if (!firstName || !lastName || !birthDate || !position || phone.length < 9) {
                  setError("Iltimos, barcha majburiy maydonlarni to‘ldiring");
                  return;
                }
                setError(null);
                setStep(2);
              }}
              className="cyber-btn-primary w-full py-3"
            >
              Keyingi bosqich (Email tasdiqlash)
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleCompleteRegistration} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-400">
                Elektron pochta * {invite.allowedDomain && `(@${invite.allowedDomain} domeni)`}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="cyber-input"
                placeholder="ism@gmail.com"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-400">Yangi parol *</label>
                <div className="relative flex items-center">
                  <input
                    type={showPassword ? "text" : "password"}
                    minLength={8}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="cyber-input pr-10"
                    placeholder="Kamida 8 belgi"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Parolni yashirish" : "Parolni ko‘rish"}
                    className="absolute right-2.5 text-slate-400 transition hover:text-cyan-400"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <div className="mt-1.5 flex gap-1">
                  {[1, 2, 3, 4].map((lvl) => (
                    <span
                      key={lvl}
                      className={`h-1 flex-1 rounded-full ${
                        strength >= lvl
                          ? strength >= 3
                            ? "bg-emerald-500"
                            : "bg-amber-500"
                          : "bg-slate-200 dark:bg-[#1E2D45]"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-400">Parolni tasdiqlang *</label>
                <div className="relative flex items-center">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    minLength={8}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="cyber-input pr-10"
                    placeholder="Parolni qayta kiriting"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((v) => !v)}
                    aria-label={showConfirmPassword ? "Parolni yashirish" : "Parolni ko‘rish"}
                    className="absolute right-2.5 text-slate-400 transition hover:text-cyan-400"
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button type="button" onClick={() => setStep(1)} className="cyber-btn-secondary">
                Orqaga
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleSendOtp}
                className="cyber-btn-secondary flex-1 border-cyan-500/40 text-cyan-500"
              >
                {otpSent ? "Kodni qayta yuborish" : "Emailga tasdiqlash kodi yuborish"}
              </button>
            </div>

            {otpSent && (
              <div className="space-y-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  6 xonali tasdiqlash kodi pochtangizga yuborildi
                </div>
                {devCode && (
                  <div className="font-mono text-xs text-cyan-300">
                    Demo OTP kodi (SMTP ulanmaganda): <strong className="text-sm">{devCode}</strong>
                  </div>
                )}
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    maxLength={6}
                    required
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                    placeholder="6 xonali kodni kiriting"
                    className="cyber-input pl-9 tracking-widest"
                  />
                </div>
                <button type="submit" disabled={submitting} className="cyber-btn-primary w-full py-3">
                  {submitting ? "Faollashtirilmoqda..." : "Tasdiqlash va testni boshlash"}
                </button>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
