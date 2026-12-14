import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Calculator, Loader2, RotateCcw, Send, Sparkles, AlertCircle } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { generateFreeStudioReply } from '../../utils/studioAssistant';
import { Button } from '../ui/Button';
import { Section, SectionHeader } from '../ui/Section';

interface CoachMessage {
  role: 'user' | 'model';
  text: string;
}

type CoachMode = 'free-guide' | 'gemini-live';

const ACTIVITY_LEVELS = [
  { id: 'sedentary', label: 'Sedentary (Desk / Minimal movement)', factor: 1.2 },
  { id: 'light', label: 'Lightly Active (1–3 sessions/week)', factor: 1.375 },
  { id: 'moderate', label: 'Moderately Active (3–5 sessions/week)', factor: 1.55 },
  { id: 'active', label: 'Very Active (6+ sessions/week)', factor: 1.725 },
];

const CALORIE_GOALS = [
  { id: 'loss', label: 'Gentle Fat Loss (−350 kcal)', offset: -350 },
  { id: 'maintain', label: 'Maintain & Tone (Balanced)', offset: 0 },
  { id: 'gain', label: 'Strength & Lean Gain (+250 kcal)', offset: 250 },
];

const QUICK_COACH_PROMPTS = [
  'Create a 1-week beginner workout plan for women',
  'Suggest a simple Indian vegetarian meal plan',
  'Suggest an Indian non-vegetarian fitness meal plan',
  'What are your studio timings and membership plans?',
];

export const ToolsSection: React.FC = () => {
  // BMI & Daily Calorie Calculator state (Mifflin-St Jeor for women)
  const [age, setAge] = useState<string>('28');
  const [heightCm, setHeightCm] = useState<string>('160');
  const [weightKg, setWeightKg] = useState<string>('62');
  const [activityId, setActivityId] = useState<string>('light');
  const [goalId, setGoalId] = useState<string>('maintain');

  const calcResult = useMemo(() => {
    const a = Number(age);
    const h = Number(heightCm);
    const w = Number(weightKg);

    if (!Number.isFinite(a) || !Number.isFinite(h) || !Number.isFinite(w) || a < 14 || a > 90 || h < 120 || h > 220 || w < 30 || w > 200) {
      return null;
    }

    const heightM = h / 100;
    const bmi = w / (heightM * heightM);

    // Women's Mifflin-St Jeor equation: 10*W + 6.25*H - 5*A - 161
    const bmr = 10 * w + 6.25 * h - 5 * a - 161;
    const activity = ACTIVITY_LEVELS.find((item) => item.id === activityId) ?? ACTIVITY_LEVELS[1];
    const goal = CALORIE_GOALS.find((item) => item.id === goalId) ?? CALORIE_GOALS[1];
    const maintenanceCalories = Math.round(bmr * activity.factor);
    const targetCalories = Math.max(1200, maintenanceCalories + goal.offset);

    let bmiCategory = 'Balanced Weight Range';
    if (bmi < 18.5) bmiCategory = 'Underweight Range';
    else if (bmi >= 25 && bmi < 30) bmiCategory = 'Overweight Range';
    else if (bmi >= 30) bmiCategory = 'Higher Weight Range';

    const proteinGrams = Math.round(w * 1.2);

    return {
      bmi: bmi.toFixed(1),
      bmiCategory,
      bmr: Math.round(bmr),
      maintenanceCalories,
      targetCalories,
      proteinGrams,
    };
  }, [age, heightCm, weightKg, activityId, goalId]);

  const INITIAL_MESSAGE: CoachMessage = {
    role: 'model',
    text: `Namaste! Welcome to the ${siteConfig.brand.name} Wellness Assistant. Ask me for a 1-week beginner workout plan, Indian vegetarian or non-vegetarian meal ideas, PCOS-friendly tips, or our Kamla Nagar studio timings & batches.`,
  };

  // Coach mode: defaults to Free Studio Guide so visitors get instant zero-cost plans;
  // Live Gemini AI mode calls /api/coach directly when a Gemini API key is configured.
  const [coachMode, setCoachMode] = useState<CoachMode>('free-guide');
  const [messages, setMessages] = useState<CoachMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [coachError, setCoachError] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const chatFeedRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = chatFeedRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isLoading]);

  const renderFormattedText = (text: string) => {
    // Render **bold** spans cleanly without exposing raw markdown asterisks
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={idx} className="font-semibold text-[#2B1537]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  const sendCoachMessage = async (promptText: string, isRetry = false) => {
    const trimmed = promptText.trim();
    if (!trimmed || isLoading) return;

    setCoachError(null);
    setLastFailedPrompt(null);

    if (coachMode === 'free-guide') {
      const reply = generateFreeStudioReply(trimmed);
      setMessages((prev) => [
        ...prev,
        { role: 'user', text: trimmed },
        { role: 'model', text: reply },
      ]);
      setInput('');
      return;
    }

    const baseHistory = isRetry ? messages : [...messages];
    if (!isRetry) {
      setMessages([...messages, { role: 'user', text: trimmed }]);
      setInput('');
    }
    setIsLoading(true);

    try {
      const response = await fetch('/api/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: isRetry ? baseHistory.slice(0, -1) : baseHistory,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Could not reach the AI Fitness Coach.');
      }

      setMessages((prev) => [...prev, { role: 'model', text: data.reply as string }]);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to reach AI Fitness Coach right now.';
      setCoachError(message);
      setLastFailedPrompt(trimmed);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Section id="tools" tone="ivory" ariaLabelledBy="tools-heading">
      <SectionHeader
        id="tools-heading"
        eyebrow="Free Studio Wellness Tools"
        title="Plan your daily rhythm with clarity"
        subtitle="Estimate your daily calorie needs with our women-specific calculator or ask our AI Wellness Coach for beginner workouts and Indian home-meal ideas."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: BMI + Daily Calorie Calculator */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-[#D9B382]/40 p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3E3E1] text-[#9A5560]">
                <Calculator className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#2B1537]">
                  BMI &amp; Daily Calorie Guide
                </h3>
                <p className="text-xs text-[#1E1A22]/60">
                  Mifflin-St Jeor formula calibrated for women
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div>
                <label
                  htmlFor="calc-age"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#2B1537] mb-1"
                >
                  Age (yrs)
                </label>
                <input
                  id="calc-age"
                  type="number"
                  min={14}
                  max={90}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full rounded-xl border border-[#D9B382]/50 bg-[#FAF6F1] px-3 py-2.5 text-sm tabular-nums text-[#1E1A22] focus:border-[#B76E79] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="calc-height"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#2B1537] mb-1"
                >
                  Height (cm)
                </label>
                <input
                  id="calc-height"
                  type="number"
                  min={120}
                  max={220}
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                  className="w-full rounded-xl border border-[#D9B382]/50 bg-[#FAF6F1] px-3 py-2.5 text-sm tabular-nums text-[#1E1A22] focus:border-[#B76E79] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="calc-weight"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#2B1537] mb-1"
                >
                  Weight (kg)
                </label>
                <input
                  id="calc-weight"
                  type="number"
                  min={30}
                  max={200}
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  className="w-full rounded-xl border border-[#D9B382]/50 bg-[#FAF6F1] px-3 py-2.5 text-sm tabular-nums text-[#1E1A22] focus:border-[#B76E79] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div>
                <label
                  htmlFor="calc-activity"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#2B1537] mb-1"
                >
                  Weekly Activity Level
                </label>
                <select
                  id="calc-activity"
                  value={activityId}
                  onChange={(e) => setActivityId(e.target.value)}
                  className="w-full rounded-xl border border-[#D9B382]/50 bg-[#FAF6F1] px-3 py-2.5 text-sm text-[#1E1A22] focus:border-[#B76E79] focus:outline-none"
                >
                  {ACTIVITY_LEVELS.map((act) => (
                    <option key={act.id} value={act.id}>
                      {act.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="calc-goal"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#2B1537] mb-1"
                >
                  Your Wellness Goal
                </label>
                <select
                  id="calc-goal"
                  value={goalId}
                  onChange={(e) => setGoalId(e.target.value)}
                  className="w-full rounded-xl border border-[#D9B382]/50 bg-[#FAF6F1] px-3 py-2.5 text-sm text-[#1E1A22] focus:border-[#B76E79] focus:outline-none"
                >
                  {CALORIE_GOALS.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {calcResult ? (
              <div className="rounded-xl bg-[#2B1537] text-[#FAF6F1] p-5 space-y-4">
                <div className="grid grid-cols-2 gap-4 border-b border-[#D9B382]/25 pb-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#D9B382]">
                      Estimated BMI
                    </p>
                    <p className="font-display text-3xl font-semibold tabular-nums mt-0.5">
                      {calcResult.bmi}
                    </p>
                    <p className="text-xs text-[#FAF6F1]/75">{calcResult.bmiCategory}</p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#D9B382]">
                      Daily Target
                    </p>
                    <p className="font-display text-3xl font-semibold tabular-nums mt-0.5">
                      {calcResult.targetCalories} kcal
                    </p>
                    <p className="text-xs text-[#FAF6F1]/75 tabular-nums">
                      ~{calcResult.proteinGrams}g protein / day
                    </p>
                  </div>
                </div>
                <p className="text-xs text-[#FAF6F1]/80 tabular-nums">
                  Resting BMR: {calcResult.bmr} kcal · Maintenance: {calcResult.maintenanceCalories} kcal
                </p>
              </div>
            ) : (
              <div className="rounded-xl bg-[#F3E3E1] p-4 text-xs text-[#2B1537]">
                Enter valid age (14–90), height (120–220 cm), and weight (30–200 kg) to view your
                estimate.
              </div>
            )}
          </div>

          <p className="mt-5 text-[11px] leading-relaxed text-[#1E1A22]/60">
            Gentle note: BMI and calorie formulas are general starting points—they do not measure
            muscle tone, bone density, or hormonal health. Our coaches at {siteConfig.brand.name}{' '}
            help tailor habits to how you feel, not just numbers.
          </p>
        </div>

        {/* Right: AI Fitness Coach powered by Gemini */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-[#D9B382]/40 p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2B1537] text-[#D9B382]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#2B1537]">
                    Wellness &amp; Workout Coach
                  </h3>
                  <p className="text-xs text-[#1E1A22]/60">
                    {coachMode === 'free-guide'
                      ? 'Instant Free Studio Guide · No API key required'
                      : 'Live Gemini AI Mode · Uses configured GEMINI_API_KEY'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div
                  role="tablist"
                  aria-label="Coach assistant mode"
                  className="inline-flex rounded-lg bg-[#F3E3E1] p-0.5 border border-[#D9B382]/35"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={coachMode === 'free-guide'}
                    onClick={() => {
                      setCoachMode('free-guide');
                      setCoachError(null);
                    }}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                      coachMode === 'free-guide'
                        ? 'bg-[#2B1537] text-[#FAF6F1]'
                        : 'text-[#2B1537]/75 hover:text-[#2B1537]'
                    }`}
                  >
                    Free Guide
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={coachMode === 'gemini-live'}
                    onClick={() => {
                      setCoachMode('gemini-live');
                      setCoachError(null);
                    }}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                      coachMode === 'gemini-live'
                        ? 'bg-[#2B1537] text-[#FAF6F1]'
                        : 'text-[#2B1537]/75 hover:text-[#2B1537]'
                    }`}
                  >
                    Live AI
                  </button>
                </div>

                {messages.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      setMessages([INITIAL_MESSAGE]);
                      setCoachError(null);
                      setLastFailedPrompt(null);
                    }}
                    aria-label="Reset coach conversation"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#D9B382]/45 px-2.5 py-1.5 text-[11px] font-medium text-[#2B1537] hover:bg-[#F3E3E1] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            {/* Quick Prompt Chips */}
            <div className="flex flex-wrap gap-2 mb-4" aria-label="Suggested questions">
              {QUICK_COACH_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={isLoading}
                  onClick={() => sendCoachMessage(q)}
                  className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#F3E3E1] text-[#2B1537] hover:bg-[#ebd3d0] border border-[#D9B382]/35 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Conversation Feed */}
            <div
              ref={chatFeedRef}
              aria-live="polite"
              className="h-[300px] overflow-y-auto rounded-xl bg-[#FAF6F1] border border-[#D9B382]/30 p-4 space-y-3 mb-4 scroll-smooth"
            >
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-[#2B1537] text-[#FAF6F1]'
                        : 'bg-white text-[#1E1A22] border border-[#D9B382]/30'
                    }`}
                  >
                    {msg.role === 'model' ? renderFormattedText(msg.text) : msg.text}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 rounded-2xl bg-white border border-[#D9B382]/30 px-4 py-3 text-sm text-[#2B1537]/75">
                    <Loader2 className="h-4 w-4 animate-spin text-[#B76E79]" aria-hidden="true" />
                    Preparing your coaching response...
                  </div>
                </div>
              )}
            </div>

            {coachError && (
              <div
                role="alert"
                className="mb-3 rounded-xl bg-[#F3E3E1] border border-[#9A2E3D]/30 px-4 py-3 text-xs text-[#9A2E3D] flex flex-wrap items-center justify-between gap-3"
              >
                <div className="flex items-start gap-2 flex-1 min-w-[200px]">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{coachError}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {lastFailedPrompt && (
                    <button
                      type="button"
                      onClick={() => {
                        const prompt = lastFailedPrompt;
                        setCoachMode('free-guide');
                        setCoachError(null);
                        setLastFailedPrompt(null);
                        setMessages((prev) => [
                          ...prev,
                          { role: 'model', text: generateFreeStudioReply(prompt) },
                        ]);
                      }}
                      className="rounded-lg bg-[#B76E79] px-3 py-1.5 text-[11px] font-medium text-white hover:bg-[#9A5560] cursor-pointer"
                    >
                      Use Free Guide
                    </button>
                  )}
                  {lastFailedPrompt && (
                    <button
                      type="button"
                      onClick={() => sendCoachMessage(lastFailedPrompt, true)}
                      className="rounded-lg bg-[#2B1537] px-3 py-1.5 text-[11px] font-medium text-[#FAF6F1] hover:bg-[#1E0D28] cursor-pointer"
                    >
                      Retry
                    </button>
                  )}
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
                      lastFailedPrompt ||
                        `Hello ${siteConfig.brand.name}, I have a fitness question.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-[#2B1537]/25 bg-white px-3 py-1.5 text-[11px] font-medium text-[#2B1537] hover:bg-[#FAF6F1]"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>

          <div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendCoachMessage(input);
              }}
              className="flex items-center gap-2"
            >
              <label htmlFor="coach-input" className="sr-only">
                Ask the AI Fitness Coach a question
              </label>
              <input
                id="coach-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask for a 1-week beginner plan, veg diet ideas, or batch info..."
                disabled={isLoading}
                className="flex-1 rounded-xl border border-[#D9B382]/50 bg-[#FAF6F1] px-4 py-3 text-sm text-[#1E1A22] placeholder:text-[#1E1A22]/45 focus:border-[#B76E79] focus:outline-none"
              />
              <Button
                type="submit"
                variant="primary"
                disabled={isLoading || !input.trim()}
                aria-label="Send message to AI Wellness Coach"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Ask</span>
              </Button>
            </form>
            <p className="mt-2.5 text-[11px] text-[#1E1A22]/60">
              Educational fitness &amp; nutrition guidance only—not medical advice. Visit{' '}
              {siteConfig.brand.name} in Agra for a personalised assessment with our female coaches.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
};
