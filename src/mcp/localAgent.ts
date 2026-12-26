import { PROJECTS, SKILL_DOMAINS } from '../data/portfolio';
import { executeMcpTool } from './tools';
import type {
  AgentApiResponse,
  AgentHistoryItem,
  AgentUiAction,
  ToolCallTrace,
} from './types';

function makeCallId(index: number) {
  return `local_${Date.now()}_${index}`;
}

function nowMs(): number {
  return typeof performance !== 'undefined' && performance.now
    ? performance.now()
    : Date.now();
}

function invokeTool(
  name: string,
  args: Record<string, unknown>,
  trace: ToolCallTrace[],
  uiActions: AgentUiAction[]
): Record<string, unknown> {
  const start = nowMs();
  const { result, isError } = executeMcpTool(name, args);
  const durationMs = Math.max(1, Math.round(nowMs() - start));

  trace.push({
    id: makeCallId(trace.length),
    name,
    args,
    result,
    durationMs,
    isError,
  });

  if (name === 'navigate_to_section' && !isError) {
    const section = String(args.section || '');
    uiActions.push({
      type: 'navigate',
      target: section,
      label: `Scroll to #${section}`,
    });
  } else if (name === 'open_resume' && !isError) {
    const res = result as { resumeUrl?: string };
    uiActions.push({
      type: 'open_resume',
      target: res.resumeUrl || '/Mod_Resume.pdf',
      label: 'Open Resume PDF',
    });
  }

  return (result || {}) as Record<string, unknown>;
}

const DEFAULT_SUGGESTIONS = [
  "Summarize Mod's profile & education",
  'Show AI/ML & FastAPI projects',
  'Tell me about ALITHEA.AI',
  'What did he build at MITAOE?',
  'Take me to Projects',
  'Get contact info & resume',
];

function formatProjectSummary(p: {
  id: string;
  title: string;
  date: string;
  status?: string;
  shortDescription: string;
  technologies: string[];
  links?: { github?: string; live?: string; liveLabel?: string };
}): string {
  const statusTag = p.status && p.status !== 'Completed' ? ` _(${p.status})_` : '';
  const links: string[] = [];
  if (p.links?.github) links.push(`[Code](${p.links.github})`);
  if (p.links?.live) links.push(`[${p.links.liveLabel || 'Live'}](${p.links.live})`);
  const linkStr = links.length > 0 ? ` — ${links.join(' · ')}` : '';
  return `- **${p.title}** (${p.date})${statusTag}: ${p.shortDescription} Tech: \`${p.technologies.slice(0, 5).join(', ')}\`${linkStr}`;
}

export function runLocalMcpAgent(
  rawMessage: string,
  _history: AgentHistoryItem[] = []
): AgentApiResponse {
  const message = rawMessage.trim();
  const q = message.toLowerCase();
  const toolCalls: ToolCallTrace[] = [];
  const uiActions: AgentUiAction[] = [];
  const sections: string[] = [];

  if (!message) {
    return {
      reply:
        "Ask me anything about Mod Deore's **projects**, **skills**, **internship**, **hackathons**, **certifications**, or ask me to **navigate** to any section!",
      toolCalls,
      uiActions,
      mode: 'local',
      suggestions: DEFAULT_SUGGESTIONS.slice(0, 4),
    };
  }

  // Greeting check
  const isPureGreeting = /^(hi|hello|hey|yo|namaste|good (morning|afternoon|evening)|hola)[!. ]*$/i.test(
    q
  );
  if (isPureGreeting) {
    invokeTool('get_profile', {}, toolCalls, uiActions);
    return {
      reply:
        "Hi! Ask me anything about Mod Deore's **projects**, **skills**, **internship**, **awards**, **certifications**, or **contact info**.",
      toolCalls,
      uiActions,
      mode: 'local',
      suggestions: [
        "Summarize Mod's profile",
        'Show AI/ML projects',
        'What are his strongest skills?',
        'How can I contact him?',
      ],
    };
  }

  // Navigation intent
  const navPatterns: Array<{ match: RegExp; section: string; label: string }> = [
    { match: /\b(home|top|hero)\b/, section: 'home', label: 'Hero' },
    { match: /\b(about|story|bio)\b/, section: 'about', label: 'About' },
    { match: /\b(experience|intern|internship)\b/, section: 'experience', label: 'Experience' },
    { match: /\b(skills?|stack|tech)\b/, section: 'skills', label: 'Skills' },
    { match: /\b(projects?|work|portfolio)\b/, section: 'projects', label: 'Projects' },
    { match: /\b(programming|leetcode|github|coding)\b/, section: 'programming', label: 'Programming' },
    { match: /\b(hackathons?|codesprint|awards?)\b/, section: 'hackathons', label: 'Hackathons' },
    { match: /\b(events?|chess|10x|speaking)\b/, section: 'events', label: 'Events' },
    { match: /\b(affiliations?|clubs?|leadership)\b/, section: 'affiliations', label: 'Affiliations' },
    { match: /\b(mcp|agent section|connect claude)\b/, section: 'mcp-agent', label: 'MCP Agent' },
    { match: /\b(contact|email|reach|hire)\b/, section: 'contact', label: 'Contact' },
  ];

  const navTriggerMatch = q.match(
    /\b(?:go to|take me(?: to)?|scroll(?: me)?(?: to)?|jump to|navigate to|open section|show section)\s+(?:the\s+)?([a-z0-9 -]+)/
  );
  if (navTriggerMatch) {
    const targetPhrase = navTriggerMatch[1];
    const matchedNav =
      navPatterns.find((p) => p.match.test(targetPhrase)) ||
      navPatterns.find((p) => p.match.test(q));
    if (matchedNav) {
      invokeTool('navigate_to_section', { section: matchedNav.section }, toolCalls, uiActions);
      sections.push(`Scrolling you smoothly to the **${matchedNav.label}** section (\`#${matchedNav.section}\`).`);
    }
  }

  // Specific project deep-dive intent
  const matchedProjects = PROJECTS.filter((p) => {
    const shortId = p.id.replace(/-/g, ' ');
    const baseName = p.title.split('—')[0].trim().toLowerCase();
    return (
      q.includes(p.id.toLowerCase()) ||
      q.includes(shortId) ||
      q.includes(baseName) ||
      (p.id === 'alithea-ai' && /\balithea\b/.test(q)) ||
      (p.id === 'plant-disease' && /\b(plant|crop|leaf|disease)\b/.test(q)) ||
      (p.id === 'movie-recommender' && /\b(movie|tmdb|film)\b/.test(q)) ||
      (p.id === 'happycore' && /\b(happy\s?core|laptop)\b/.test(q)) ||
      (p.id === 'pharmamitra' && /\b(pharma|pharmacy|barcode|pos)\b/.test(q)) ||
      (p.id === 'sevasetu' && /\b(seva\s?setu|civic|food donation|ngo)\b/.test(q)) ||
      (p.id === 'nexusguard' && /\b(nexus\s?guard|agent security|gateway|audit)\b/.test(q)) ||
      (p.id === 'eduexpress' && /\b(edu\s?express|youtube)\b/.test(q))
    );
  });

  if (matchedProjects.length > 0) {
    for (const proj of matchedProjects.slice(0, 2)) {
      const details = invokeTool('get_project_details', { projectId: proj.id }, toolCalls, uiActions) as {
        title?: string;
        date?: string;
        status?: string;
        fullDescription?: string;
        technologies?: string[];
        links?: { github?: string; live?: string; liveLabel?: string };
      };
      const links: string[] = [];
      if (details.links?.github) links.push(`[GitHub](${details.links.github})`);
      if (details.links?.live) links.push(`[${details.links.liveLabel || 'Live Demo'}](${details.links.live})`);
      const statusText = details.status && details.status !== 'Completed' ? ` · **${details.status}**` : '';
      sections.push(
        `### ${details.title}\n` +
          `**Year:** ${details.date}${statusText}\n\n` +
          `${details.fullDescription}\n\n` +
          `**Stack:** \`${(details.technologies || []).join('`, `')}\`` +
          (links.length > 0 ? `\n\n**Links:** ${links.join(' · ')}` : '')
      );
    }
  }

  // Broad project search intent
  const asksProjects =
    matchedProjects.length === 0 &&
    /\b(projects?|built|build|apps?|websites?|systems?|portfolio|deep learning|computer vision|nlp|mern)\b/.test(q);

  if (asksProjects) {
    const techKeywords = [
      'fastapi',
      'flask',
      'react',
      'node',
      'mongodb',
      'oracle',
      'tensorflow',
      'keras',
      'cnn',
      'gemini',
      'streamlit',
      'python',
      'java',
      'scikit-learn',
      'lightgbm',
      'nltk',
      'jwt',
      'ai',
    ];
    const detectedTech = techKeywords.find((t) => q.includes(t));
    const args: Record<string, unknown> = {};
    if (detectedTech && detectedTech !== 'ai') {
      args.technology = detectedTech;
    } else if (/\b(ai|ml|machine learning|deep learning|nlp|vision|genai)\b/.test(q)) {
      args.query = 'AI';
    } else if (/\bfeatured|top|best\b/.test(q)) {
      args.featuredOnly = true;
    }

    let result = invokeTool('search_projects', args, toolCalls, uiActions) as {
      count?: number;
      projects?: Array<{
        id: string;
        title: string;
        date: string;
        status?: string;
        shortDescription: string;
        technologies: string[];
        links?: { github?: string; live?: string; liveLabel?: string };
      }>;
    };

    // Fallback to all projects if narrow filter matched 0
    if (!result.projects || result.projects.length === 0) {
      result = invokeTool('search_projects', {}, toolCalls, uiActions) as typeof result;
    }

    const list = (result.projects || []).map(formatProjectSummary).join('\n');
    const heading =
      Object.keys(args).length > 0 && result.count
        ? `Found **${result.count} matching project${result.count === 1 ? '' : 's'}**:`
        : `Mod Deore has **${result.count || 0} portfolio projects**:`;
    sections.push(`${heading}\n${list}`);
  }

  // Resume intent
  if (/\b(resume|cv|pdf|download)\b/.test(q)) {
    const res = invokeTool('open_resume', {}, toolCalls, uiActions) as { resumeUrl?: string };
    sections.push(
      `Here is Mod Deore's latest resume: [Download / View Mod_Deore_Resume.pdf](${res.resumeUrl || '/Mod_Resume.pdf'}).`
    );
  }

  // Profile / education / summary / recruiter intent
  if (
    /\b(who is|about|profile|summary|summarize|overview|bio|education|cgpa|college|mitaoe|degree|university|hsc|ssc|recruiter|intro|introduce|tell me about mod)\b/.test(
      q
    )
  ) {
    const profile = invokeTool('get_profile', {}, toolCalls, uiActions) as {
      name?: string;
      headline?: string;
      tags?: string[];
      location?: string;
      highlights?: string[];
      education?: Array<{ institution: string; degree: string; duration: string; score: string }>;
    };
    const eduLines = (profile.education || [])
      .map((e) => `- **${e.degree}** — ${e.institution} (${e.duration}) · **${e.score}**`)
      .join('\n');
    const highlightLines = (profile.highlights || []).map((h) => `- ${h}`).join('\n');
    sections.push(
      `**${profile.name}** — _${profile.headline}_ (${(profile.tags || []).join(' | ')})\n` +
        `Based in **${profile.location}**.\n\n` +
        `**Highlights:**\n${highlightLines}\n\n` +
        `**Education:**\n${eduLines}`
    );
  }

  // Experience / internship intent
  if (/\b(experience|intern|internship|work history|job|role|shift|attendance|16 rest)\b/.test(q)) {
    const expRes = invokeTool('get_experience', {}, toolCalls, uiActions) as {
      experiences?: Array<{
        company: string;
        role: string;
        duration: string;
        location: string;
        description: string[];
        technologies: string[];
      }>;
    };
    const blocks = (expRes.experiences || [])
      .map(
        (exp) =>
          `**${exp.role}** at **${exp.company}** (${exp.duration}, ${exp.location})\n` +
          exp.description.map((d) => `- ${d}`).join('\n') +
          `\nTech: \`${exp.technologies.join('`, `')}\``
      )
      .join('\n\n');
    sections.push(`### Experience\n${blocks}`);
  }

  // Skills intent
  if (
    /\b(skills?|tech stack|stack|languages?|frameworks?|tools?|proficiency|know|docker|aws|python|java|c\+\+|react|fastapi|flask|sql|mongodb|oracle|llm|agentic|geoai|genai)\b/.test(
      q
    ) &&
    matchedProjects.length === 0
  ) {
    const matchedDomain = SKILL_DOMAINS.find(
      (d) =>
        q.includes(d.id.replace('-', ' ')) ||
        (d.id === 'ai-ml' && /\b(ai|ml|deep learning|nlp|cnn)\b/.test(q)) ||
        (d.id === 'languages' && /\blanguages?\b/.test(q)) ||
        (d.id === 'databases' && /\b(database|sql|mongo|oracle|mysql)\b/.test(q)) ||
        (d.id === 'cloud-concepts' && /\b(cloud|devops|docker|aws|dsa|oop|system design)\b/.test(q)) ||
        (d.id === 'exploring' && /\b(explor|llm|agentic|geoai|genai|generative)\b/.test(q))
    );
    const args: Record<string, unknown> = {};
    if (matchedDomain) {
      args.domainId = matchedDomain.id;
    }
    const specificTerms = [
      'python',
      'java',
      'c++',
      'javascript',
      'sql',
      'flask',
      'fastapi',
      'react',
      'node',
      'docker',
      'aws',
      'mongodb',
      'oracle',
      'mysql',
      'tensorflow',
      'pandas',
      'numpy',
      'streamlit',
      'llm',
      'geoai',
    ];
    const queryTerm = specificTerms.find((t) => q.includes(t));
    if (!matchedDomain && queryTerm) {
      args.query = queryTerm;
    }

    let skillRes = invokeTool('get_skills', args, toolCalls, uiActions) as {
      domains?: Array<{ name: string; skills: Array<{ name: string; level: number }> }>;
    };
    if (!skillRes.domains || skillRes.domains.length === 0) {
      skillRes = invokeTool('get_skills', {}, toolCalls, uiActions) as typeof skillRes;
    }

    const formatted = (skillRes.domains || [])
      .map(
        (d) =>
          `- **${d.name}:** ${d.skills.map((s) => `${s.name} (\`${s.level}%\`)`).join(', ')}`
      )
      .join('\n');
    sections.push(`### Technical Skills\n${formatted}`);
  }

  // Hackathons / Events / Affiliations intent
  if (
    /\b(hackathon|codesprint|sih|award|rank|3rd|runner|competition|event|chess|fide|10x|coding ninjas|cmo|club|leadership|affiliation|speaker|arbiter)\b/.test(
      q
    )
  ) {
    let category = 'all';
    if (/\b(hackathon|codesprint|award|rank|competition)\b/.test(q) && !/\b(event|chess|10x|club)\b/.test(q)) {
      category = 'hackathons';
    } else if (/\b(event|chess|fide|arbiter|speaker)\b/.test(q) && !/\b(club|affiliation)\b/.test(q)) {
      category = 'events';
    } else if (/\b(affiliation|club|cmo|leadership)\b/.test(q) && !/\b(hackathon|chess)\b/.test(q)) {
      category = 'affiliations';
    }

    const achRes = invokeTool('get_achievements_and_events', { category }, toolCalls, uiActions) as {
      hackathons?: Array<{ title: string; achievement: string; date: string; description: string; link?: string }>;
      events?: Array<{ title: string; date: string; location: string; description: string; link?: string }>;
      affiliations?: Array<{ name: string; role: string; description: string }>;
    };

    const parts: string[] = [];
    if (achRes.hackathons?.length) {
      parts.push(
        '**Hackathons & Competitions:**\n' +
          achRes.hackathons
            .map(
              (h) =>
                `- **${h.title}** — _${h.achievement}_ (${h.date}): ${h.description}` +
                (h.link ? ` [Post](${h.link})` : '')
            )
            .join('\n')
      );
    }
    if (achRes.events?.length) {
      parts.push(
        '**Events & Speaking:**\n' +
          achRes.events
            .map(
              (e) =>
                `- **${e.title}** (${e.date}, ${e.location}): ${e.description}` +
                (e.link ? ` [Post](${e.link})` : '')
            )
            .join('\n')
      );
    }
    if (achRes.affiliations?.length) {
      parts.push(
        '**Leadership & Affiliations:**\n' +
          achRes.affiliations.map((a) => `- **${a.name}** — _${a.role}_: ${a.description}`).join('\n')
      );
    }
    if (parts.length > 0) sections.push(parts.join('\n\n'));
  }

  // Certifications intent
  if (/\b(certif|certificate|cisco|deloitte|forage|credential|badge)\b/.test(q)) {
    const certRes = invokeTool('get_certifications', {}, toolCalls, uiActions) as {
      certifications?: Array<{ title: string; issuer: string; description: string; url: string }>;
    };
    const lines = (certRes.certifications || [])
      .map((c) => `- **${c.title}** — _${c.issuer}_: ${c.description} [View Certificate](${c.url})`)
      .join('\n');
    sections.push(`### Certifications\n${lines}`);
  }

  // Contact / socials / hire intent
  if (/\b(contact|email|mail|reach|hire|connect|github|linkedin|leetcode|instagram|social|location|where)\b/.test(q)) {
    const contact = invokeTool('get_contact_info', {}, toolCalls, uiActions) as {
      email?: string;
      location?: string;
      resumeUrl?: string;
      availability?: string;
      socials?: { github: string; linkedin: string; leetcode: string; instagram: string };
    };
    sections.push(
      `### Contact & Links\n` +
        `- **Email:** [${contact.email}](mailto:${contact.email})\n` +
        `- **Location:** ${contact.location}\n` +
        `- **Profiles:** [GitHub](${contact.socials?.github}) · [LinkedIn](${contact.socials?.linkedin}) · [LeetCode](${contact.socials?.leetcode}) · [Instagram](${contact.socials?.instagram})\n` +
        `- **Resume:** [View PDF](${contact.resumeUrl})\n\n` +
        `_${contact.availability}_`
    );
  }

  // Fallback when query didn't match a specific domain
  if (sections.length === 0) {
    const profile = invokeTool('get_profile', {}, toolCalls, uiActions) as {
      name?: string;
      tagline?: string;
    };
    const projs = invokeTool('search_projects', { query: message.split(/\s+/)[0] }, toolCalls, uiActions) as {
      count?: number;
      projects?: Array<{
        id: string;
        title: string;
        date: string;
        status?: string;
        shortDescription: string;
        technologies: string[];
        links?: { github?: string; live?: string; liveLabel?: string };
      }>;
    };

    if (projs.count && projs.count > 0 && projs.projects) {
      sections.push(
        `I searched Mod's portfolio for **"${message}"** and found:\n` +
          projs.projects.map(formatProjectSummary).join('\n')
      );
    } else {
      sections.push(
        `I'm **${profile.name}'s Portfolio MCP Agent** (${profile.tagline}). I didn't find an exact match for "${message}", so here's what I can inspect for you:\n` +
          `- **Profile & Education** (B.Tech CSE, 9.02 CGPA at MITAOE)\n` +
          `- **8 Projects** (ALITHEA.AI, NexusGuard, EduExpress, SevaSetu, Plant Disease, PharmaMitra, Movie Recommender, HappyCore)\n` +
          `- **Skills, Experience, Hackathons, Events, Certifications & Contact**\n` +
          `- **Site Actions** (e.g. "Take me to Projects" or "Open resume")`
      );
    }
  }

  const nextSuggestions =
    matchedProjects.length > 0
      ? ['Show all AI/ML projects', "What are Mod's skills?", 'Get contact info & resume']
      : asksProjects
        ? ['Tell me about ALITHEA.AI', 'Tell me about NexusGuard', 'What did he build at MITAOE?']
        : ['Show AI/ML & FastAPI projects', 'Show certifications', 'Get contact info & resume'];

  return {
    reply: sections.join('\n\n'),
    toolCalls,
    uiActions,
    mode: 'local',
    suggestions: nextSuggestions,
  };
}
