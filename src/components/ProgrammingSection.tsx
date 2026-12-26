import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Code2,
  ExternalLink,
  Github,
  Star,
  Terminal,
} from 'lucide-react';
import { GitHubCalendar } from 'react-github-calendar';
import 'react-github-calendar/tooltips.css';
import { SITE } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './TiltCard';

const GITHUB_USERNAME = 'moddeore';
const LEETCODE_USERNAME = 'mod1004';

type ActiveTab = 'github' | 'leetcode';

interface GitHubUser {
  public_repos: number;
}

interface GitHubRepo {
  stargazers_count: number;
  fork: boolean;
}

interface LeetCodeData {
  submissionCalendar: Record<string, number>;
}

const GITHUB_THEME = {
  dark: ['#111827', '#0c4a6e', '#0284c7', '#38bdf8', '#7dd3fc'],
};

const LC_COLORS = ['#111827', '#78350f', '#b45309', '#f59e0b', '#fcd34d'];

function getLCLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

function LeetCodeHeatmap({ calendar }: { calendar: Record<string, number> }) {
  const { weeks, totalSubmissions, activeDays, monthLabels } = useMemo(() => {
    const byDate = new Map<string, number>();
    let total = 0;
    for (const [ts, count] of Object.entries(calendar)) {
      const d = new Date(Number(ts) * 1000);
      const key = d.toISOString().slice(0, 10);
      byDate.set(key, (byDate.get(key) || 0) + count);
      total += count;
    }

    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    const start = new Date(today);
    start.setUTCDate(start.getUTCDate() - 364);
    start.setUTCDate(start.getUTCDate() - start.getUTCDay());

    const cols: Array<Array<{ date: string; count: number; level: number }>> = [];
    const months: Array<{ label: string; col: number }> = [];
    let lastMonth = -1;
    let active = 0;

    const cursor = new Date(start);
    let colIdx = 0;
    while (cursor <= today) {
      const week: Array<{ date: string; count: number; level: number }> = [];
      for (let dow = 0; dow < 7; dow++) {
        const key = cursor.toISOString().slice(0, 10);
        const count = cursor <= today ? byDate.get(key) || 0 : -1;
        if (count > 0) active += 1;
        if (dow === 0 && cursor.getUTCMonth() !== lastMonth && cursor <= today) {
          lastMonth = cursor.getUTCMonth();
          months.push({
            label: cursor.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }),
            col: colIdx,
          });
        }
        week.push({ date: key, count, level: count > 0 ? getLCLevel(count) : 0 });
        cursor.setUTCDate(cursor.getUTCDate() + 1);
      }
      cols.push(week);
      colIdx += 1;
    }

    return { weeks: cols, totalSubmissions: total, activeDays: active, monthLabels: months };
  }, [calendar]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400 mb-3">
        <span>
          <strong className="text-white font-mono">{totalSubmissions}</strong> submissions in the last year
        </span>
        <span>
          Total active days: <strong className="text-white font-mono">{activeDays}</strong>
        </span>
      </div>

      <div className="overflow-x-auto pb-2 flex justify-start lg:justify-center">
        <div className="inline-block min-w-max">
          <div className="relative h-4 mb-1 text-[10px] text-gray-400">
            {monthLabels.map((m) => (
              <span
                key={`${m.label}-${m.col}`}
                style={{ left: `${m.col * 16}px` }}
                className="absolute"
              >
                {m.label}
              </span>
            ))}
          </div>

          <div className="flex gap-[3px]">
            {weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-[3px]">
                {week.map((day) =>
                  day.count < 0 ? (
                    <span key={day.date} className="w-[13px] h-[13px]" />
                  ) : (
                    <span
                      key={day.date}
                      title={`${day.count} submission${day.count === 1 ? '' : 's'} on ${day.date}`}
                      style={{ backgroundColor: LC_COLORS[day.level] }}
                      className="w-[13px] h-[13px] rounded-[2px] border border-white/[0.04] hover:ring-1 hover:ring-amber-300 transition-transform"
                    />
                  )
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-end gap-1.5 mt-3 text-[11px] text-gray-400">
            <span>Less</span>
            {LC_COLORS.map((c) => (
              <span
                key={c}
                style={{ backgroundColor: c }}
                className="w-[11px] h-[11px] rounded-[2px] border border-white/10"
              />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProgrammingSection() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('github');

  const [ghUser, setGhUser] = useState<GitHubUser | null>(null);
  const [totalStars, setTotalStars] = useState(0);
  const [ghLoading, setGhLoading] = useState(true);
  const [ghError, setGhError] = useState<string | null>(null);

  const [lc, setLc] = useState<LeetCodeData | null>(null);
  const [lcLoading, setLcLoading] = useState(true);
  const [lcError, setLcError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchGitHub() {
      try {
        setGhLoading(true);
        setGhError(null);
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`),
        ]);
        if (!uRes.ok || !rRes.ok) throw new Error('GitHub API rate limit reached or unavailable.');
        const [uData, rData]: [GitHubUser, GitHubRepo[]] = await Promise.all([
          uRes.json(),
          rRes.json(),
        ]);
        if (!active) return;
        setGhUser(uData);
        setTotalStars(rData.filter((r) => !r.fork).reduce((acc, r) => acc + r.stargazers_count, 0));
      } catch (err) {
        if (!active) return;
        setGhError(err instanceof Error ? err.message : 'Unable to load GitHub stats.');
      } finally {
        if (active) setGhLoading(false);
      }
    }

    async function fetchLeetCode() {
      try {
        setLcLoading(true);
        setLcError(null);
        const res = await fetch(`https://leetcode-api-faisalshohag.vercel.app/${LEETCODE_USERNAME}`);
        if (!res.ok) throw new Error('LeetCode stats unavailable right now.');
        const data: LeetCodeData = await res.json();
        if (!active) return;
        if (!data.submissionCalendar || typeof data.submissionCalendar !== 'object') {
          throw new Error('Unexpected LeetCode response.');
        }
        setLc(data);
      } catch (err) {
        if (!active) return;
        setLcError(err instanceof Error ? err.message : 'Unable to load LeetCode stats.');
      } finally {
        if (active) setLcLoading(false);
      }
    }

    fetchGitHub();
    fetchLeetCode();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="programming"
      className="section-padding bg-gradient-to-b from-background via-background/95 to-background relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionHeading title="Programming" subtitle="GitHub & LeetCode Activity" />

        {/* 2 Tab Headers */}
        <div className="flex justify-center -mt-4 mb-10">
          <div className="inline-flex p-1.5 rounded-2xl glass-morphism border border-white/10 gap-1.5">
            {[
              { id: 'github' as const, label: 'GitHub', icon: Github, accent: 'from-sky-500/25 to-cyan-500/20 border-primary/50 text-white' },
              { id: 'leetcode' as const, label: 'LeetCode', icon: Code2, accent: 'from-amber-500/25 to-orange-500/20 border-amber-400/50 text-white' },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-7 sm:px-10 py-3 rounded-xl text-sm sm:text-base font-semibold transition-colors flex items-center gap-2.5 ${
                    isActive ? 'text-white' : 'text-gray-400 hover:text-gray-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="programming-tab-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className={`absolute inset-0 rounded-xl bg-gradient-to-r border ${tab.accent}`}
                    />
                  )}
                  <Icon
                    size={18}
                    className={`relative z-10 ${
                      isActive
                        ? tab.id === 'github'
                          ? 'text-primary'
                          : 'text-amber-400'
                        : 'text-gray-400'
                    }`}
                  />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'github' ? (
              <motion.div
                key="github"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* GitHub Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-2xl mx-auto">
                  {[
                    { label: 'Public Repos', value: ghUser?.public_repos ?? '—', icon: BookOpen },
                    { label: 'Total Stars', value: ghLoading ? '—' : totalStars, icon: Star },
                  ].map((s) => {
                    const Icon = s.icon;
                    return (
                      <div
                        key={s.label}
                        className="glass-morphism rounded-xl p-5 border border-white/10 hover:border-primary/35 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs uppercase tracking-wider text-gray-400">{s.label}</span>
                          <div className="p-2 rounded-lg bg-primary/10 text-primary">
                            <Icon size={16} />
                          </div>
                        </div>
                        <div className="text-3xl font-bold text-white font-mono">
                          {ghLoading ? (
                            <span className="inline-block h-8 w-12 rounded bg-white/10 animate-pulse" />
                          ) : (
                            s.value
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* GitHub Heatmap */}
                <TiltCard glowOnHover={false} className="border-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <Terminal size={18} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">GitHub Contribution Graph</h3>
                        <p className="text-xs text-gray-400">Live public GitHub activity for @{GITHUB_USERNAME}</p>
                      </div>
                    </div>
                    <a
                      href={SITE.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline inline-flex items-center gap-1"
                    >
                      github.com/{GITHUB_USERNAME} <ExternalLink size={12} />
                    </a>
                  </div>

                  <div className="overflow-x-auto pb-2 flex justify-start lg:justify-center">
                    <GitHubCalendar
                      username={GITHUB_USERNAME}
                      colorScheme="dark"
                      theme={GITHUB_THEME}
                      blockSize={13}
                      blockMargin={4}
                      fontSize={13}
                      errorMessage="Couldn't load GitHub contributions right now."
                    />
                  </div>
                </TiltCard>

                {ghError && (
                  <div className="max-w-2xl mx-auto rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-sm text-amber-200 text-center">
                    {ghError}
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="leetcode"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <TiltCard glowOnHover={false} className="border-amber-400/15">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-amber-500/15 text-amber-400">
                        <Code2 size={18} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">LeetCode Activity Heatmap</h3>
                        <p className="text-xs text-gray-400">Live submission activity for @{LEETCODE_USERNAME}</p>
                      </div>
                    </div>
                    <a
                      href={SITE.socials.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-amber-400 hover:underline inline-flex items-center gap-1"
                    >
                      leetcode.com/u/{LEETCODE_USERNAME} <ExternalLink size={12} />
                    </a>
                  </div>

                  {lcLoading ? (
                    <div className="py-12 text-center text-sm text-gray-400 animate-pulse">
                      Loading live LeetCode heatmap...
                    </div>
                  ) : lc && Object.keys(lc.submissionCalendar).length > 0 ? (
                    <LeetCodeHeatmap calendar={lc.submissionCalendar} />
                  ) : (
                    <div className="py-6 text-center text-sm text-amber-200">
                      {lcError || 'No submission activity found.'}{' '}
                      <a
                        href={SITE.socials.leetcode}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-white"
                      >
                        Open LeetCode profile →
                      </a>
                    </div>
                  )}
                </TiltCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
