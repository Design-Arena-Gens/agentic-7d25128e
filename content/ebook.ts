export interface Practice {
  title: string;
  steps: string[];
}

export interface DoctrinePoint {
  title: string;
  detail: string;
}

export interface Chapter {
  id: string;
  title: string;
  subtitle: string;
  quote: string;
  overview: string;
  doctrine: DoctrinePoint[];
  practices: Practice[];
  reflectionPrompts: string[];
  successIndicators: string[];
}

export const chapters: Chapter[] = [
  {
    id: "foundation",
    title: "The Grounded Foundation",
    subtitle: "Anchor your identity in values that do not sway with opinion",
    quote:
      "Masculinity is not a performance; it is a practiced alignment between conviction and conduct.",
    overview:
      "Every decisive man begins with a grounded sense of identity. This chapter helps you define the code you live by, map the roles you play, and establish the rituals that keep you centered when culture pulls in every direction.",
    doctrine: [
      {
        title: "Conviction before circumstance",
        detail:
          "Write your code before the conflict. A masculine frame is forged by commitments made in clarity and maintained under pressure."
      },
      {
        title: "Identity is stewardship, not ego",
        detail:
          "You steward gifts, responsibilities, and relationships. When you detach from ego, you protect what matters instead of defending a fragile persona."
      },
      {
        title: "Rituals outrank motivation",
        detail:
          "Motivation is optional; rituals are non-negotiable. Your protocols for sleep, training, reflection, and planning determine your center of gravity."
      }
    ],
    practices: [
      {
        title: "Draft your personal constitution",
        steps: [
          "Define five values you will not betray, even when pressured.",
          "List the non-negotiable standards for your body, mind, work, and relationships.",
          "Write a 90-day pledge that names the man you will be, the behaviors you will execute, and the behaviors you are eliminating."
        ]
      },
      {
        title: "Design the anchoring ritual",
        steps: [
          "Choose a 20-minute morning routine that includes breathwork, movement, and journaling.",
          "Select an evening reflection that reviews the day, names lessons, and sets intentions.",
          "Document the triggers that knock you off center and create counters to neutralize them."
        ]
      }
    ],
    reflectionPrompts: [
      "Where am I negotiating with my values to stay comfortable?",
      "What identity statements about myself need to be rewritten to align with my mission?",
      "Which rituals have lapsed, and what is the first small step to reinstate them?"
    ],
    successIndicators: [
      "You can recite your personal constitution without reading it.",
      "Morning and evening rituals are executed at least five days per week.",
      "Loved ones describe you as consistent under pressure."
    ]
  },
  {
    id: "mission",
    title: "Mission Lock-In",
    subtitle: "Define the work worth sacrificing for",
    quote: "Discipline is unbearable without a mission that deserves it.",
    overview:
      "Men drift when their mission is vague. Here you will extract the signal from the noise, commit to a mission that stretches you, and build the strategic clarity to move from idea to execution.",
    doctrine: [
      {
        title: "Clarity kills hesitation",
        detail:
          "When your mission is explicit, your calendar, energy, and relationships align to support it."
      },
      {
        title: "Legacy beats goals",
        detail:
          "Goals expire; legacy compels. Frame objectives inside the bigger story of the impact you are building."
      },
      {
        title: "Strategy is an act of protection",
        detail:
          "A strategic plan guards your mission from distraction by pre-deciding focus, milestones, and resources."
      }
    ],
    practices: [
      {
        title: "Mission articulation drill",
        steps: [
          "Name the problem in the world you are built to solve.",
          "Define the people who benefit when you solve it.",
          "List the leverage you possess—skills, network, capital, insights—that make you uniquely fit for the task." 
        ]
      },
      {
        title: "90-day theater of operations",
        steps: [
          "Break the mission into three horizon lines: 90 days, 12 months, 3 years.",
          "Map decisive actions for the next 90 days, with weekly checkpoints and single measurable outcomes.",
          "Schedule debriefs every two weeks to evaluate morale, momentum, and resource allocation."
        ]
      }
    ],
    reflectionPrompts: [
      "Where do I dilute my mission by saying yes to distractions?",
      "Which allies amplify my mission, and how will I strengthen those alliances?",
      "What sacrifices must I embrace to make room for the next level of execution?"
    ],
    successIndicators: [
      "Your calendar and budget reflect the mission priorities.",
      "You measure progress weekly using a visible scorecard.",
      "Your team or family can articulate your mission without prompting."
    ]
  },
  {
    id: "physique",
    title: "Physique and Performance",
    subtitle: "Forge a body that can carry the weight of your calling",
    quote:
      "A man's body is a broadcast of his discipline; strength is both practical and symbolic.",
    overview:
      "Physical rigor precedes mental sharpness. This chapter structures training, recovery, and supplementation so your body becomes an asset, not a liability.",
    doctrine: [
      {
        title: "Strength before aesthetics",
        detail:
          "Train to lift, carry, sprint, and endure. A capable body communicates reliability."
      },
      {
        title: "Recovery is part of the rep",
        detail:
          "Sleep, mobility, and nutrition are operational requirements, not luxuries."
      },
      {
        title: "Measure what matters",
        detail:
          "Track load, volume, sleep debt, and biomarkers. Data keeps emotion out of decision making."
      }
    ],
    practices: [
      {
        title: "Hybrid training protocol",
        steps: [
          "Program four strength sessions built on compound lifts with progressive overload.",
          "Add two energy system sessions: one sprint-based, one zone-two endurance.",
          "Schedule mobility or contrast therapy twice per week to maintain tissue quality."
        ]
      },
      {
        title: "Recovery operating procedure",
        steps: [
          "Set a hard digital sunset 60 minutes before bed with a dark, cool sleep environment.",
          "Adopt a 3-2-1 nutrition cadence: last full meal 3 hours before bed, hydration cut 2 hours prior, nothing but breathwork in final hour.",
          "Track HRV and resting heart rate three times per week; adjust training intensity when markers slide."
        ]
      }
    ],
    reflectionPrompts: [
      "Does my physical presence reflect the respect I have for my mission?",
      "Where am I overtraining or under-recovering out of ego?",
      "What physical challenge will I schedule to test my current limits?"
    ],
    successIndicators: [
      "You maintain strength standards in the big three lifts relative to bodyweight.",
      "You average 7+ hours of quality sleep tracked objectively.",
      "Energy levels remain high through demanding weeks without reliance on stimulants."
    ]
  },
  {
    id: "mind",
    title: "Cerebral Sharpness",
    subtitle: "Think strategically under pressure",
    quote:
      "Your mind is a command center—train it to parse complexity and act with precision.",
    overview:
      "Mental resilience is engineered through deliberate challenges, disciplined consumption, and structured learning. This chapter equips you to stay lethal in your thinking.",
    doctrine: [
      {
        title: "Input disciplines output",
        detail:
          "Guard what enters your mind. Strong filters deliver strong decisions."
      },
      {
        title: "Stress inoculation builds poise",
        detail:
          "Expose yourself to controlled adversity so that chaos becomes familiar terrain."
      },
      {
        title: "Synthesis beats accumulation",
        detail:
          "Knowledge matters when integrated into models and behaviors, not when hoarded as trivia."
      }
    ],
    practices: [
      {
        title: "Cognitive conditioning",
        steps: [
          "Schedule weekly strategy sessions to solve one complex problem on paper.",
          "Adopt a single-note system (digital or analog) for rapid capture and review.",
          "Implement quarterly deload weeks where you fast from media, news, and non-essential input."
        ]
      },
      {
        title: "Stress inoculation ladder",
        steps: [
          "Identify stressors you avoid—public speaking, conflict, negotiation.",
          "Design a ladder of exposure starting at tolerable discomfort and ascending weekly.",
          "Pair each exposure with breath training and post-action review to encode lessons."
        ]
      }
    ],
    reflectionPrompts: [
      "Which mental models have served me this quarter? Which must be upgraded?",
      "Where does impatience sabotage my strategic thinking?",
      "What original idea am I producing from my learning inputs this month?"
    ],
    successIndicators: [
      "You execute weekly deep work blocks without digital interruption.",
      "You can articulate three mental models guiding current decisions.",
      "You respond to stressors with intentional breath and posture control."
    ]
  },
  {
    id: "emotion",
    title: "Emotional Command",
    subtitle: "Lead your emotions so they do not lead you",
    quote:
      "Stoicism is not suppression—it is mastery. Emotion is a tool, not a dictator.",
    overview:
      "Masculine steadiness is emotional literacy with disciplined expression. Learn to process emotion fast, communicate cleanly, and remain grounded when volatility spikes.",
    doctrine: [
      {
        title: "Name it to neutralize it",
        detail:
          "Emotions unacknowledged turn into reactions. Label and observe before choosing action."
      },
      {
        title: "Boundaries preserve bandwidth",
        detail:
          "Clear relational boundaries prevent emotional leaks and resentment."
      },
      {
        title: "Gentleness is strength under control",
        detail:
          "Compassion delivered from a strong frame deepens trust without diluting authority."
      }
    ],
    practices: [
      {
        title: "Emotion decoding protocol",
        steps: [
          "When triggered, run the loop: breathe, label, locate in body, choose response.",
          "Document patterns of recurring emotions and the stories attached to them.",
          "Request feedback from a trusted ally on how your emotional presence is received."
        ]
      },
      {
        title: "Boundary lab",
        steps: [
          "List relationships requiring upgraded boundaries—team, partner, clients.",
          "Define the standard, the request, and the consequence for each boundary.",
          "Rehearse the conversations and schedule them. Follow up with written confirmation."
        ]
      }
    ],
    reflectionPrompts: [
      "Where am I passive-aggressive instead of direct?",
      "What emotional patterns did I inherit that must end with me?",
      "How will I practice calm authority in the week ahead?"
    ],
    successIndicators: [
      "You recover composure quickly after emotional spikes.",
      "You state boundaries clearly without apology.",
      "You receive feedback from trusted people that your presence feels both firm and safe."
    ]
  },
  {
    id: "relationships",
    title: "Masculine Relationships",
    subtitle: "Cultivate alliances, brotherhood, and intimacy without compromise",
    quote:
      "A man is measured by the quality of the relationships he builds and protects.",
    overview:
      "Isolation is a liability. This chapter constructs the ecosystem of brotherhood, mentorship, and intimate partnership that sharpens and sustains you.",
    doctrine: [
      {
        title: "Brotherhood beats bravado",
        detail:
          "Find men who challenge you privately and champion you publicly."
      },
      {
        title: "Lead with generosity, protect with boundaries",
        detail:
          "Give freely, but never at the expense of the mission. Clarity prevents resentment."
      },
      {
        title: "Intimacy requires presence",
        detail:
          "Your partner needs your full attention, not leftovers after war."
      }
    ],
    practices: [
      {
        title: "Alliance mapping",
        steps: [
          "Draw three circles: inner circle (ride-or-die), development circle (grow together), influence circle (you pour into them).",
          "Set monthly checkpoints with each inner circle member.",
          "Identify one mentor and one protégé to intentionally engage this quarter."
        ]
      },
      {
        title: "Presence protocol at home",
        steps: [
          "Create a decompression ritual before entering home spaces (breathing, journaling, short walk).",
          "Use the 3-question check-in nightly: What was meaningful? Where did I struggle? How can we support each other tomorrow?",
          "Schedule weekly intimacy planning—emotional, intellectual, physical."
        ]
      }
    ],
    reflectionPrompts: [
      "Who sharpens me and who softens my edge?",
      "What conversations am I avoiding that would deepen trust?",
      "How can I practice presence with the people who matter most this week?"
    ],
    successIndicators: [
      "You have at least three allies who know your full mission and support it.",
      "Your partner or closest friends report feeling seen and prioritized.",
      "You eliminate relationships rooted in convenience rather than alignment."
    ]
  },
  {
    id: "wealth",
    title: "Wealth, Work, and Dominion",
    subtitle: "Command resources with integrity and long-term vision",
    quote:
      "Provision is more than income—it is creating infrastructure for others to thrive.",
    overview:
      "Financial leadership is part of masculine stewardship. Build cashflow, manage risk, and architect work that creates impact across generations.",
    doctrine: [
      {
        title: "Cashflow funds conviction",
        detail:
          "Margin lets you make bold choices without begging for permission."
      },
      {
        title: "Systems over hustle",
        detail:
          "Build processes that compound results. Hustle without systems is disguised stagnation."
      },
      {
        title: "Invest where you influence",
        detail:
          "Deploy capital, time, and talent in arenas where your presence increases the yield."
      }
    ],
    practices: [
      {
        title: "Financial command board",
        steps: [
          "Establish dashboards for income, profit, reserves, investments, and generosity.",
          "Set allocation targets (living, investing, giving, R&D) and review monthly.",
          "Document risk thresholds and contingency plans for downturns."
        ]
      },
      {
        title: "Work architecture",
        steps: [
          "Audit your calendar by energy and revenue impact; eliminate or delegate the bottom 20%.",
          "Design operating rhythms for team communication, innovation, and accountability.",
          "Schedule quarterly sabbaticals (even mini-versions) to replenish vision and creativity."
        ]
      }
    ],
    reflectionPrompts: [
      "Where am I operating from scarcity instead of strategy?",
      "Is my earning model aligned with my values and desired legacy?",
      "What asset class or skill must I master next?"
    ],
    successIndicators: [
      "You maintain six months of operating reserves.",
      "You invest a fixed percentage of income into long-term vehicles.",
      "Your work schedule reflects time for mastery, leadership, and renewal."
    ]
  },
  {
    id: "leadership",
    title: "Command Presence",
    subtitle: "Lead teams and communities with courage and clarity",
    quote:
      "Authority is granted to the man who takes responsibility for outcomes others avoid.",
    overview:
      "Command presence is built through decisive leadership, precise communication, and the ability to create momentum under pressure. This chapter equips you to lead at scale without losing your soul.",
    doctrine: [
      {
        title: "Responsibility precedes authority",
        detail:
          "Take ownership before you demand control. Trust follows men who embrace accountability."
      },
      {
        title: "Communication is an operating system",
        detail:
          "Clear cadence, clear language, and clear expectations eliminate chaos."
      },
      {
        title: "Courage is contagious",
        detail:
          "Your willingness to act despite fear becomes the permission slip for others."
      }
    ],
    practices: [
      {
        title: "Leadership battle rhythm",
        steps: [
          "Establish weekly briefings that align mission, metrics, and morale.",
          "Practice decisive communication: situation, decision, rationale, next steps.",
          "Develop after-action reviews for every major initiative to extract lessons."
        ]
      },
      {
        title: "Decision pressure training",
        steps: [
          "Simulate high-pressure scenarios with your team quarterly.",
          "Assign rotating leadership roles to develop depth and redundancy.",
          "Critique the decision process, not just the outcome, to reinforce principle-based thinking."
        ]
      }
    ],
    reflectionPrompts: [
      "Where am I tolerating mediocrity in myself or others?",
      "What decision have I delayed that now requires immediate action?",
      "Who is the next leader I must develop?"
    ],
    successIndicators: [
      "Your team understands the mission, metrics, and their role in both.",
      "You conduct structured debriefs after wins and losses.",
      "You are sought out for leadership during crisis."
    ]
  },
  {
    id: "legacy",
    title: "Legacy and Continuity",
    subtitle: "Build something your sons and daughters will be proud to carry",
    quote:
      "Legacy is not memory of you; it is a future improved because you existed.",
    overview:
      "The masculine journey culminates in legacy—structures, traditions, and people equipped to continue the mission. Design the transfer of wisdom, wealth, and culture intentionally.",
    doctrine: [
      {
        title: "Document the blueprint",
        detail:
          "Codify what you have learned so the next generation can start further ahead."
      },
      {
        title: "Ritualize remembrance",
        detail:
          "Create traditions that transmit values: annual rites, letters, retreats."
      },
      {
        title: "Generosity is the capstone",
        detail:
          "Give in ways that align with your mission, multiplying impact beyond your lifetime."
      }
    ],
    practices: [
      {
        title: "Legacy codex",
        steps: [
          "Write letters to your future lineage capturing lessons, failures, and convictions.",
          "Record video or audio chronicles detailing pivotal stories.",
          "Design a mentorship model for sons, daughters, or proteges with staged responsibilities."
        ]
      },
      {
        title: "Continuity portfolio",
        steps: [
          "Establish trusts, wills, or operating agreements that reflect your values.",
          "Define succession or stewardship plans for businesses, properties, and charitable endeavors.",
          "Schedule annual legacy summits to review direction with key family or team members."
        ]
      }
    ],
    reflectionPrompts: [
      "What am I building that will outlive me?",
      "Which stories must be preserved to transmit our culture?",
      "How can I invest in someone twenty years younger this quarter?"
    ],
    successIndicators: [
      "You maintain a living document of lessons and letters.",
      "Structures exist to manage assets and mission without you.",
      "The people you lead feel prepared to advance the vision forward."
    ]
  }
];
