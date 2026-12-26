import {
  AFFILIATIONS,
  CERTIFICATIONS,
  CORE_EXPERTISE,
  EDUCATION,
  EVENTS,
  EXPERIENCES,
  HACKATHONS,
  PROFILE_OVERVIEW,
  PROJECTS,
  SITE,
  SKILL_DOMAINS,
  SKILLS,
} from '../data/portfolio';
import type {
  McpPromptDefinition,
  McpResourceDefinition,
  McpToolDefinition,
} from './types';

export const MCP_SERVER_INFO = {
  name: 'mod-deore-portfolio-mcp',
  title: "Mod Deore's Portfolio MCP Server",
  version: '1.0.0',
  description:
    'Model Context Protocol server exposing structured access to Mod Deore’s profile, projects, skills, experience, hackathons, events, certifications, and contact information.',
  protocolVersion: '2025-03-26',
  supportedProtocolVersions: ['2025-03-26', '2024-11-05'],
} as const;

export const PORTFOLIO_SECTIONS = [
  'home',
  'about',
  'experience',
  'skills',
  'projects',
  'programming',
  'hackathons',
  'events',
  'affiliations',
  'mcp-agent',
  'contact',
] as const;

export const MCP_TOOLS: McpToolDefinition[] = [
  {
    name: 'get_profile',
    title: 'Get Profile & Education',
    description:
      'Retrieve Mod Deore’s profile overview, headline, core expertise groups, education history (B.Tech CGPA, HSC, SSC), location, socials, and resume link.',
    category: 'data',
    exposeExternally: true,
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: 'search_projects',
    title: 'Search Projects',
    description:
      'Search and filter Mod Deore’s portfolio projects by keyword, technology stack (e.g. FastAPI, React, MongoDB, TensorFlow, Gemini), or featured status.',
    category: 'data',
    exposeExternally: true,
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Optional keyword to match against project title, summary, or description.',
        },
        technology: {
          type: 'string',
          description: 'Optional technology filter (e.g. "Python", "FastAPI", "React", "CNN").',
        },
        featuredOnly: {
          type: 'boolean',
          description: 'If true, only return featured projects.',
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'get_project_details',
    title: 'Get Project Details',
    description:
      'Get full architecture, description, technologies, status, links, and screenshot metadata for a specific project by ID or title.',
    category: 'data',
    exposeExternally: true,
    inputSchema: {
      type: 'object',
      properties: {
        projectId: {
          type: 'string',
          description:
            'Project ID (e.g. alithea-ai, nexusguard, eduexpress, sevasetu, plant-disease, pharmamitra, movie-recommender, happycore) or partial project name.',
        },
      },
      required: ['projectId'],
      additionalProperties: false,
    },
  },
  {
    name: 'get_skills',
    title: 'Get Technical Skills',
    description:
      'Retrieve Mod Deore’s technical skills and proficiency levels (0–100), optionally filtered by domain ID or keyword.',
    category: 'data',
    exposeExternally: true,
    inputSchema: {
      type: 'object',
      properties: {
        domainId: {
          type: 'string',
          description: 'Optional skill domain ID to filter by.',
          enum: SKILL_DOMAINS.map((d) => d.id),
        },
        query: {
          type: 'string',
          description: 'Optional keyword to filter skill names (e.g. "Python", "Docker", "LLM").',
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'get_experience',
    title: 'Get Experience',
    description:
      'Retrieve Mod Deore’s internship and engineering experience timeline, including role, dates, deliverables, and tech stack.',
    category: 'data',
    exposeExternally: true,
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: 'get_achievements_and_events',
    title: 'Get Hackathons, Events & Leadership',
    description:
      'Retrieve Mod Deore’s hackathons and coding competition awards (e.g. CodeSprint 2025), organized events, speaking roles, and campus leadership affiliations.',
    category: 'data',
    exposeExternally: true,
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          description: 'Optional filter: "hackathons", "events", "affiliations", or "all".',
          enum: ['all', 'hackathons', 'events', 'affiliations'],
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'get_certifications',
    title: 'Get Certifications',
    description: 'Retrieve verified certifications earned by Mod Deore with issuers and links.',
    category: 'data',
    exposeExternally: true,
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: 'get_contact_info',
    title: 'Get Contact & Links',
    description:
      'Retrieve Mod Deore’s email address, location, resume URL, and social profiles (GitHub, LinkedIn, LeetCode, Instagram).',
    category: 'data',
    exposeExternally: true,
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: 'navigate_to_section',
    title: 'Navigate to Section',
    description:
      'Scroll the portfolio website smoothly to a specific section when a visitor asks to view or jump to it.',
    category: 'action',
    exposeExternally: false,
    inputSchema: {
      type: 'object',
      properties: {
        section: {
          type: 'string',
          description: 'Section ID on the portfolio page to scroll to.',
          enum: [...PORTFOLIO_SECTIONS],
        },
      },
      required: ['section'],
      additionalProperties: false,
    },
  },
  {
    name: 'open_resume',
    title: 'Open Resume PDF',
    description: 'Provide a direct action button to view or download Mod Deore’s resume PDF.',
    category: 'action',
    exposeExternally: false,
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
  },
];

export const EXTERNAL_MCP_TOOLS = MCP_TOOLS.filter((tool) => tool.exposeExternally);

export const MCP_RESOURCES: McpResourceDefinition[] = [
  {
    uri: 'portfolio://profile',
    name: 'Mod Deore — Profile & Education',
    description: 'Profile summary, headline, core expertise, and academic background.',
    mimeType: 'application/json',
  },
  {
    uri: 'portfolio://projects',
    name: 'Mod Deore — All Projects',
    description: 'Complete list of 8 software, AI/ML, and full-stack projects.',
    mimeType: 'application/json',
  },
  {
    uri: 'portfolio://skills',
    name: 'Mod Deore — Skills Matrix',
    description: 'Technical skills organized across 7 domains with proficiency scores.',
    mimeType: 'application/json',
  },
  {
    uri: 'portfolio://experience',
    name: 'Mod Deore — Experience & Achievements',
    description: 'Internship experience, hackathons, events, affiliations, and certifications.',
    mimeType: 'application/json',
  },
  {
    uri: 'portfolio://contact',
    name: 'Mod Deore — Contact & Resume',
    description: 'Email, location, social URLs, and resume path.',
    mimeType: 'application/json',
  },
];

export const MCP_PROMPTS: McpPromptDefinition[] = [
  {
    name: 'recruiter_summary',
    description: 'Generate a concise recruiter-ready overview of Mod Deore’s background and strengths.',
    arguments: [
      {
        name: 'role',
        description: 'Optional target role (e.g. "AI/ML Intern", "Backend Engineer").',
        required: false,
      },
    ],
  },
  {
    name: 'project_deep_dive',
    description: 'Produce a technical deep dive into one of Mod Deore’s portfolio projects.',
    arguments: [
      {
        name: 'projectId',
        description: 'Project ID such as alithea-ai, nexusguard, eduexpress, or sevasetu.',
        required: true,
      },
    ],
  },
  {
    name: 'interview_questions',
    description: 'Draft tailored technical interview questions based on Mod Deore’s real projects and stack.',
    arguments: [
      {
        name: 'focus',
        description: 'Optional focus area (e.g. "AI/ML", "FastAPI", "Full-Stack").',
        required: false,
      },
    ],
  },
];

function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function asBoolean(value: unknown): boolean {
  return value === true;
}

export function executeMcpTool(
  name: string,
  rawArgs: Record<string, unknown> = {}
): { result: unknown; isError?: boolean } {
  const args = rawArgs && typeof rawArgs === 'object' ? rawArgs : {};

  switch (name) {
    case 'get_profile': {
      return {
        result: {
          name: SITE.copyrightName,
          headline: SITE.heroHeadline.join(' '),
          tags: [...SITE.heroTags],
          tagline: SITE.heroLeftTagline.join(' '),
          location: SITE.location,
          overview: PROFILE_OVERVIEW,
          education: EDUCATION,
          coreExpertise: CORE_EXPERTISE.map((g) => ({
            group: g.name,
            skills: g.skills.map((s) => s.name),
          })),
          highlights: [
            'B.Tech in Computer Engineering at MIT Academy of Engineering (2024–2028), CGPA 9.02',
            'Student Intern at MIT Academy of Engineering (Jun – Aug 2026) building 16 Flask REST APIs with Oracle DB',
            'CMO, 10X Club — Coding Ninjas MITAOE (2025 – Present)',
            'Second Runner-Up (3rd Place) at CodeSprint 2025 National Level Technical Event',
            'Led Team Satwik (Top 10) in SIH 2025 inter-college selection',
          ],
          resumeUrl: SITE.resumeUrl,
          socials: SITE.socials,
        },
      };
    }

    case 'search_projects': {
      const query = asString(args.query).toLowerCase();
      const technology = asString(args.technology).toLowerCase();
      const featuredOnly = asBoolean(args.featuredOnly);

      const matches = PROJECTS.filter((project) => {
        if (featuredOnly && !project.featured) return false;
        if (technology) {
          const hasTech = project.technologies.some((t) =>
            t.toLowerCase().includes(technology)
          );
          if (!hasTech) return false;
        }
        if (query) {
          const haystack = [
            project.id,
            project.title,
            project.shortDescription,
            project.fullDescription,
            ...project.technologies,
            project.status || '',
          ]
            .join(' ')
            .toLowerCase();
          const tokens = query.split(/\s+/).filter(Boolean);
          if (!tokens.every((token) => haystack.includes(token))) return false;
        }
        return true;
      });

      return {
        result: {
          count: matches.length,
          totalProjects: PROJECTS.length,
          projects: matches.map((p) => ({
            id: p.id,
            title: p.title,
            date: p.date,
            status: p.status || 'Completed',
            featured: p.featured,
            shortDescription: p.shortDescription,
            technologies: p.technologies,
            links: p.links,
          })),
        },
      };
    }

    case 'get_project_details': {
      const target = asString(args.projectId).toLowerCase();
      if (!target) {
        return {
          isError: true,
          result: {
            error: 'Missing required argument: projectId',
            availableIds: PROJECTS.map((p) => p.id),
          },
        };
      }

      const project =
        PROJECTS.find((p) => p.id.toLowerCase() === target) ||
        PROJECTS.find(
          (p) =>
            p.id.toLowerCase().includes(target) ||
            p.title.toLowerCase().includes(target) ||
            p.shortDescription.toLowerCase().includes(target)
        );

      if (!project) {
        return {
          isError: true,
          result: {
            error: `No project found matching "${args.projectId}".`,
            availableIds: PROJECTS.map((p) => ({ id: p.id, title: p.title })),
          },
        };
      }

      return {
        result: {
          id: project.id,
          title: project.title,
          date: project.date,
          status: project.status || 'Completed',
          featured: project.featured,
          shortDescription: project.shortDescription,
          fullDescription: project.fullDescription,
          technologies: project.technologies,
          links: project.links,
          screenshotCount: project.images.length,
        },
      };
    }

    case 'get_skills': {
      const domainId = asString(args.domainId).toLowerCase();
      const query = asString(args.query).toLowerCase();

      const filteredDomains = domainId
        ? SKILL_DOMAINS.filter((d) => d.id.toLowerCase() === domainId)
        : SKILL_DOMAINS;

      const domains = filteredDomains
        .map((domain) => {
          const skills = SKILLS.filter((skill) => {
            if (skill.category !== domain.id) return false;
            if (!query) return true;
            return (
              skill.name.toLowerCase().includes(query) ||
              domain.name.toLowerCase().includes(query) ||
              domain.description.toLowerCase().includes(query)
            );
          }).map((s) => ({ name: s.name, level: s.level }));

          return {
            id: domain.id,
            name: domain.name,
            description: domain.description,
            skills,
          };
        })
        .filter((d) => d.skills.length > 0 || !query);

      return {
        result: {
          totalSkills: domains.reduce((sum, d) => sum + d.skills.length, 0),
          domains,
        },
      };
    }

    case 'get_experience': {
      return {
        result: {
          count: EXPERIENCES.length,
          experiences: EXPERIENCES,
        },
      };
    }

    case 'get_achievements_and_events': {
      const category = asString(args.category).toLowerCase() || 'all';
      return {
        result: {
          ...(category === 'all' || category === 'hackathons' ? { hackathons: HACKATHONS.map(({ images: _i, image: _img, ...rest }) => rest) } : {}),
          ...(category === 'all' || category === 'events' ? { events: EVENTS.map(({ images: _i, image: _img, ...rest }) => rest) } : {}),
          ...(category === 'all' || category === 'affiliations' ? { affiliations: AFFILIATIONS } : {}),
        },
      };
    }

    case 'get_certifications': {
      return {
        result: {
          count: CERTIFICATIONS.length,
          certifications: CERTIFICATIONS,
        },
      };
    }

    case 'get_contact_info': {
      return {
        result: {
          name: SITE.copyrightName,
          email: SITE.email,
          location: SITE.location,
          resumeUrl: SITE.resumeUrl,
          socials: SITE.socials,
          availability:
            'Open to AI/ML internships, backend/full-stack roles, research collaborations, and impactful software projects.',
        },
      };
    }

    case 'navigate_to_section': {
      const section = asString(args.section).toLowerCase();
      if (!PORTFOLIO_SECTIONS.includes(section as (typeof PORTFOLIO_SECTIONS)[number])) {
        return {
          isError: true,
          result: {
            error: `Invalid section "${args.section}".`,
            validSections: [...PORTFOLIO_SECTIONS],
          },
        };
      }
      return {
        result: {
          navigated: true,
          section,
          hash: `#${section}`,
        },
      };
    }

    case 'open_resume': {
      return {
        result: {
          opened: true,
          resumeUrl: SITE.resumeUrl,
          filename: 'Mod_Deore_Resume.pdf',
        },
      };
    }

    default:
      return {
        isError: true,
        result: {
          error: `Unknown MCP tool: ${name}`,
          availableTools: MCP_TOOLS.map((t) => t.name),
        },
      };
  }
}

export function readMcpResource(uri: string): {
  contents: Array<{ uri: string; mimeType: string; text: string }>;
} | null {
  let payload: unknown = null;
  switch (uri) {
    case 'portfolio://profile':
      payload = executeMcpTool('get_profile').result;
      break;
    case 'portfolio://projects':
      payload = executeMcpTool('search_projects').result;
      break;
    case 'portfolio://skills':
      payload = executeMcpTool('get_skills').result;
      break;
    case 'portfolio://experience':
      payload = {
        experience: executeMcpTool('get_experience').result,
        achievementsAndEvents: executeMcpTool('get_achievements_and_events').result,
        certifications: executeMcpTool('get_certifications').result,
      };
      break;
    case 'portfolio://contact':
      payload = executeMcpTool('get_contact_info').result;
      break;
    default:
      return null;
  }

  return {
    contents: [
      {
        uri,
        mimeType: 'application/json',
        text: JSON.stringify(payload, null, 2),
      },
    ],
  };
}

export function getMcpPrompt(
  name: string,
  args: Record<string, string> = {}
): { description: string; messages: Array<{ role: 'user'; content: { type: 'text'; text: string } }> } | null {
  switch (name) {
    case 'recruiter_summary': {
      const role = args.role ? ` for a ${args.role} role` : '';
      return {
        description: 'Recruiter-ready summary of Mod Deore.',
        messages: [
          {
            role: 'user',
            content: {
              type: 'text',
              text: `Using the portfolio MCP tools (get_profile, get_experience, search_projects, get_skills, get_achievements_and_events), write a crisp recruiter-ready summary of Mod Deore${role} highlighting measurable impact, strongest tech stack, and top 3 projects.`,
            },
          },
        ],
      };
    }
    case 'project_deep_dive': {
      const projectId = args.projectId || 'alithea-ai';
      return {
        description: `Technical deep dive into ${projectId}.`,
        messages: [
          {
            role: 'user',
            content: {
              type: 'text',
              text: `Call get_project_details for projectId "${projectId}" and provide a clear technical deep dive covering problem statement, architecture, key engineering decisions, tech stack, and links.`,
            },
          },
        ],
      };
    }
    case 'interview_questions': {
      const focus = args.focus ? ` focused on ${args.focus}` : '';
      return {
        description: 'Interview questions tailored to Mod Deore’s portfolio.',
        messages: [
          {
            role: 'user',
            content: {
              type: 'text',
              text: `Inspect Mod Deore’s projects, internship experience, and skills via MCP tools and generate 5 thoughtful technical interview questions${focus} grounded in his actual systems.`,
            },
          },
        ],
      };
    }
    default:
      return null;
  }
}
