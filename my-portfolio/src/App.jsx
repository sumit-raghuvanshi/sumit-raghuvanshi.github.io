import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Sparkles,
  Feather,
  ArrowLeft,
  Copy,
  Check,
  ShieldCheck,
  Code2,
  Mail,
  ExternalLink,
  Play,
  AlertTriangle,
  Radio,
  Layers,
  Award,
  Network,
  Database,
  Cpu,
  Box,
  CheckCircle2,
  Briefcase,
  Phone,
  MapPin,
  X,
  Send,
  Sun,
  Moon,
  Menu,
  Maximize2,
  Minimize2,
  Terminal,
  Activity,
  Server
} from 'lucide-react';

/**
 * Custom Inline Styles:
 * - Uses `overflow-x: clip` on html, body, #root to eliminate mobile horizontal overflow & hairline white edges
 * - Defines Playfair Display, Space Grotesk & JetBrains Mono editorial typography
 * - Includes kinetic whip-snap character animations and seamless dual-row marquee
 */
const EDITORIAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Playfair+Display:ital,wght@0,600;0,800;0,900;1,600&family=Space+Grotesk:wght@400;500;600;700&display=swap');

  html, body, #root {
    width: 100% !important;
    max-width: 100vw !important;
    min-height: 100vh;
    margin: 0 !important;
    padding: 0 !important;
    overflow-x: clip !important;
    scroll-behavior: smooth;
  }

  .font-serif-display {
    font-family: 'Playfair Display', Georgia, serif;
  }

  .font-mono-code {
    font-family: 'JetBrains Mono', monospace;
  }

  .font-sans-body {
    font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
  }

  .hero-crimson-surface {
    background: radial-gradient(circle at 50% 22%, #FF4824 0%, #FF2A00 58%, #C41E00 100%);
  }

  .whip-word {
    display: inline-flex;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
    white-space: nowrap;
    perspective: 1200px;
    max-width: 100%;
  }

  .whip-char {
    display: inline-block;
    transform-origin: 50% 85%;
    will-change: transform, opacity;
    cursor: pointer;
    transition: color 0.25s ease, text-shadow 0.25s ease;
  }

  @media (max-width: 640px) {
    .whip-word {
      max-width: 100%;
    }
    .whip-char {
      letter-spacing: -0.03em;
    }
  }

  @keyframes whipSnapIn {
    0% {
      opacity: 0;
      transform: translate3d(24px, 16px, 0) skewX(-22deg) scaleY(1.18);
    }
    55% {
      opacity: 1;
      transform: translate3d(-4px, -2px, 0) skewX(8deg) scaleY(0.95);
    }
    80% {
      transform: translate3d(2px, 1px, 0) skewX(-3deg) scaleY(1.01);
    }
    100% {
      opacity: 1;
      transform: translate3d(0, 0, 0) skewX(0deg) scaleY(1);
    }
  }

  @keyframes whipFlick {
    0% {
      transform: translate3d(0, 0, 0) skewX(0deg) scaleY(1);
    }
    28% {
      transform: translate3d(-4px, -8px, 0) skewX(-16deg) scaleY(1.15);
    }
    62% {
      transform: translate3d(3px, 2px, 0) skewX(8deg) scaleY(0.95);
    }
    100% {
      transform: translate3d(0, 0, 0) skewX(0deg) scaleY(1);
    }
  }

  .animate-whip-in {
    animation: whipSnapIn 0.72s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .animate-whip-flick {
    animation: whipFlick 0.52s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @keyframes marqueeLeft {
    0% { transform: translateX(0%); }
    100% { transform: translateX(-50%); }
  }

  @keyframes marqueeRight {
    0% { transform: translateX(-50%); }
    100% { transform: translateX(0%); }
  }

  .animate-marquee-left {
    display: flex;
    width: max-content;
    animation: marqueeLeft 32s linear infinite;
  }

  .animate-marquee-right {
    display: flex;
    width: max-content;
    animation: marqueeRight 36s linear infinite;
  }

  .marquee-container:hover .animate-marquee-left,
  .marquee-container:hover .animate-marquee-right {
    animation-play-state: paused;
  }
`;

/**
 * Interactive Character-by-Character Whip Typography Component
 */
function WhipText({ word, replaySeed = 0, secondWordClass = '' }) {
  const [flickMap, setFlickMap] = useState({});

  const triggerCharFlick = (idx) => {
    setFlickMap((prev) => ({
      ...prev,
      [idx]: (prev[idx] || 0) + 1
    }));
  };

  const spaceIndex = word.indexOf(' ');

  return (
    <span className="whip-word" aria-label={word}>
      {word.split('').map((char, idx) => {
        if (char === ' ') {
          return (
            <span
              key={`${replaySeed}-space-${idx}`}
              className="inline-block w-[0.24em]"
              aria-hidden="true"
            >
              &nbsp;
            </span>
          );
        }

        const flickCount = flickMap[idx] || 0;
        const animClass = flickCount > 0 ? 'animate-whip-flick' : 'animate-whip-in';
        const isSecondWordChar =
          Boolean(secondWordClass) && spaceIndex !== -1 && idx > spaceIndex;

        return (
          <span
            key={`${replaySeed}-${idx}-${flickCount}`}
            onMouseEnter={() => triggerCharFlick(idx)}
            onClick={() => triggerCharFlick(idx)}
            style={{
              animationDelay: flickCount > 0 ? '0ms' : `${idx * 28}ms`
            }}
            className={`whip-char ${animClass} ${
              isSecondWordChar ? secondWordClass : ''
            }`}
          >
            {char}
          </span>
        );
      })}
    </span>
  );
}

/**
 * Custom Inline SVG Architecture Schematics
 */
function DomainSchematic({ domainId }) {
  switch (domainId) {
    case 'noc':
      return (
        <svg viewBox="0 0 280 140" className="w-full h-full" fill="none">
          <rect width="280" height="140" rx="10" fill="#0D0D0D" />
          <path
            d="M0 35H280M0 70H280M0 105H280M70 0V140M140 0V140M210 0V140"
            stroke="#1E1E1E"
            strokeWidth="1"
          />
          <line
            x1="56"
            y1="70"
            x2="140"
            y2="38"
            stroke="#FF2A00"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <line x1="56" y1="70" x2="140" y2="102" stroke="#10B981" strokeWidth="2" />
          <line x1="140" y1="38" x2="224" y2="70" stroke="#10B981" strokeWidth="2" />
          <line x1="140" y1="102" x2="224" y2="70" stroke="#FF2A00" strokeWidth="2" />
          <circle cx="56" cy="70" r="14" fill="#161616" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="140" cy="38" r="13" fill="#161616" stroke="#FF2A00" strokeWidth="2" />
          <circle cx="140" cy="102" r="13" fill="#161616" stroke="#10B981" strokeWidth="2" />
          <circle cx="224" cy="70" r="14" fill="#161616" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="56" y="73" textAnchor="middle" fill="#FFF" fontSize="8" fontFamily="monospace">
            CORE
          </text>
          <text x="140" y="41" textAnchor="middle" fill="#FF2A00" fontSize="7" fontFamily="monospace">
            BGP-1
          </text>
          <text x="140" y="105" textAnchor="middle" fill="#10B981" fontSize="7" fontFamily="monospace">
            DNS-2
          </text>
          <text x="224" y="73" textAnchor="middle" fill="#FFF" fontSize="8" fontFamily="monospace">
            EDGE
          </text>
          <rect x="12" y="10" width="96" height="16" rx="4" fill="#191919" stroke="#2D2D2D" />
          <circle cx="21" cy="18" r="3" fill="#10B981" />
          <text x="29" y="21" fill="#A3A3A3" fontSize="7.5" fontFamily="monospace">
            SLA 99.98% OK
          </text>
        </svg>
      );

    case 'backend':
      return (
        <svg viewBox="0 0 280 140" className="w-full h-full" fill="none">
          <rect width="280" height="140" rx="10" fill="#0D0D0D" />
          <rect x="20" y="24" width="74" height="92" rx="8" fill="#151515" stroke="#333" />
          <text x="57" y="44" textAnchor="middle" fill="#FF2A00" fontSize="8" fontFamily="monospace">
            CLIENT
          </text>
          <rect x="30" y="54" width="54" height="14" rx="3" fill="#222" />
          <text x="57" y="64" textAnchor="middle" fill="#E5E5E5" fontSize="7" fontFamily="monospace">
            GET /api
          </text>
          <rect x="30" y="74" width="54" height="14" rx="3" fill="#222" />
          <text x="57" y="84" textAnchor="middle" fill="#10B981" fontSize="7" fontFamily="monospace">
            200 OK
          </text>

          <path d="M94 58H116M116 82H94" stroke="#FF2A00" strokeWidth="1.8" />
          <rect x="116" y="24" width="68" height="92" rx="8" fill="#181818" stroke="#FF2A00" strokeWidth="1.5" />
          <text x="150" y="46" textAnchor="middle" fill="#FFF" fontSize="8" fontWeight="bold" fontFamily="monospace">
            SPRING
          </text>
          <text x="150" y="58" textAnchor="middle" fill="#FF2A00" fontSize="7.5" fontFamily="monospace">
            FastAPI
          </text>
          <rect x="126" y="70" width="48" height="34" rx="4" fill="#101010" />
          <text x="150" y="85" textAnchor="middle" fill="#A3A3A3" fontSize="6.5" fontFamily="monospace">
            JWT / REST
          </text>
          <text x="150" y="96" textAnchor="middle" fill="#10B981" fontSize="6.5" fontFamily="monospace">
            14ms
          </text>

          <path d="M184 70H204" stroke="#10B981" strokeWidth="1.8" />
          <ellipse cx="232" cy="40" rx="26" ry="10" fill="#1F1F1F" stroke="#10B981" strokeWidth="1.4" />
          <path d="M206 40V96C206 102 258 102 258 96V40" fill="#151515" stroke="#10B981" strokeWidth="1.4" />
          <text x="232" y="74" textAnchor="middle" fill="#FFF" fontSize="7.5" fontFamily="monospace">
            SQL DB
          </text>
        </svg>
      );

    case 'ue5':
      return (
        <svg viewBox="0 0 280 140" className="w-full h-full" fill="none">
          <rect width="280" height="140" rx="10" fill="#0D0D0D" />
          <rect x="18" y="26" width="76" height="44" rx="6" fill="#171717" stroke="#FF2A00" strokeWidth="1.5" />
          <rect x="18" y="26" width="76" height="14" rx="4" fill="#FF2A00" />
          <text x="56" y="36" textAnchor="middle" fill="#FFF" fontSize="7" fontWeight="bold" fontFamily="monospace">
            Event Tick
          </text>
          <text x="56" y="55" textAnchor="middle" fill="#D4D4D4" fontSize="7" fontFamily="monospace">
            DeltaTime
          </text>

          <path d="M94 48C115 48 112 72 132 72" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="132" y="48" width="84" height="52" rx="6" fill="#171717" stroke="#3B82F6" strokeWidth="1.5" />
          <rect x="132" y="48" width="84" height="14" rx="4" fill="#1D4ED8" />
          <text x="174" y="58" textAnchor="middle" fill="#FFF" fontSize="7" fontWeight="bold" fontFamily="monospace">
            AI Behavior
          </text>
          <text x="174" y="78" textAnchor="middle" fill="#93C5FD" fontSize="7" fontFamily="monospace">
            C++ Combat
          </text>
          <text x="174" y="90" textAnchor="middle" fill="#10B981" fontSize="7" fontFamily="monospace">
            60.0 FPS
          </text>

          <circle cx="246" cy="70" r="18" stroke="#FF2A00" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="246" y="73" textAnchor="middle" fill="#FFF" fontSize="8" fontWeight="bold" fontFamily="monospace">
            UE5
          </text>
        </svg>
      );

    case 'rag':
      return (
        <svg viewBox="0 0 280 140" className="w-full h-full" fill="none">
          <rect width="280" height="140" rx="10" fill="#0D0D0D" />
          <rect x="16" y="22" width="66" height="38" rx="6" fill="#161616" stroke="#333" />
          <text x="49" y="39" textAnchor="middle" fill="#FF2A00" fontSize="7.5" fontFamily="monospace">
            BM25
          </text>
          <text x="49" y="50" textAnchor="middle" fill="#A3A3A3" fontSize="6.5" fontFamily="monospace">
            Lexical
          </text>

          <rect x="16" y="78" width="66" height="38" rx="6" fill="#161616" stroke="#333" />
          <text x="49" y="95" textAnchor="middle" fill="#38BDF8" fontSize="7.5" fontFamily="monospace">
            VECTOR
          </text>
          <text x="49" y="106" textAnchor="middle" fill="#A3A3A3" fontSize="6.5" fontFamily="monospace">
            Embeddings
          </text>

          <path d="M82 41L114 68M82 97L114 72" stroke="#FF2A00" strokeWidth="1.6" />
          <rect x="114" y="44" width="66" height="52" rx="8" fill="#1A1A1A" stroke="#FF2A00" strokeWidth="1.6" />
          <text x="147" y="67" textAnchor="middle" fill="#FFF" fontSize="7.5" fontWeight="bold" fontFamily="monospace">
            RERANK
          </text>
          <text x="147" y="80" textAnchor="middle" fill="#10B981" fontSize="6.5" fontFamily="monospace">
            Kafka/Spark
          </text>

          <path d="M180 70H202" stroke="#10B981" strokeWidth="1.8" />
          <rect x="202" y="36" width="62" height="68" rx="8" fill="#151515" stroke="#10B981" strokeWidth="1.4" />
          <text x="233" y="64" textAnchor="middle" fill="#FFF" fontSize="7.5" fontWeight="bold" fontFamily="monospace">
            CITED
          </text>
          <text x="233" y="77" textAnchor="middle" fill="#10B981" fontSize="7" fontFamily="monospace">
            [Doc #1]
          </text>
        </svg>
      );

    case 'art3d':
    default:
      return (
        <svg viewBox="0 0 280 140" className="w-full h-full" fill="none">
          <rect width="280" height="140" rx="10" fill="#0D0D0D" />
          <polygon points="140,22 194,52 140,82 86,52" fill="#1B1B1B" stroke="#FF2A00" strokeWidth="1.6" />
          <polygon points="86,52 140,82 140,122 86,92" fill="#131313" stroke="#525252" strokeWidth="1.4" />
          <polygon points="194,52 140,82 140,122 194,92" fill="#171717" stroke="#A3A3A3" strokeWidth="1.4" />
          <line x1="140" y1="22" x2="140" y2="82" stroke="#FF2A00" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="34" y1="112" x2="62" y2="112" stroke="#FF2A00" strokeWidth="2" />
          <line x1="34" y1="112" x2="34" y2="84" stroke="#10B981" strokeWidth="2" />
          <line x1="34" y1="112" x2="50" y2="96" stroke="#38BDF8" strokeWidth="2" />
          <text x="228" y="34" textAnchor="middle" fill="#A3A3A3" fontSize="7.5" fontFamily="monospace">
            BLENDER
          </text>
          <text x="228" y="46" textAnchor="middle" fill="#FF2A00" fontSize="7.5" fontFamily="monospace">
            MAYA PBR
          </text>
        </svg>
      );
  }
}

/**
 * 6 Specialized Career Tracks
 */
const CAREER_DOMAINS = [
  {
    id: 'ALL',
    shortLabel: 'ALL',
    roleTitle: 'Full-Spectrum Engineer',
    headline: 'FULL-SPECTRUM SYSTEMS ENGINEER | NETWORKS, DATA, BACKEND, AI & 3D',
    heroBadge: 'MCA 2026 • NETWORKS • DATA PIPELINES • FULL-STACK • AI/RAG • UE5',
    summary:
      'MCA graduate (2026) combining 24×7 Network & NOC operations discipline, distributed ETL/ELT data engineering (PySpark/Kafka/Airflow), Java/Spring Boot & Next.js full-stack development, grounded Hybrid RAG systems, and 4.5+ years of 3D/Unreal Engine 5 production.',
    credentials: [
      'MCA (2026) & BCA (2024) — Graphic Era Hill University, Dehradun',
      'CCNA Networking Fundamentals • AWS Cloud Practitioner • CLLMSP Security',
      '260+ LeetCode Solved (C++ & SQL) • LeetCode 75 & Top SQL 50 Badges'
    ],
    pillars: [
      {
        title: 'Network & NOC Operations',
        detail:
          'CCNA networking fundamentals, TCP/IP, DNS/DHCP, P1/P2 severity classification, ServiceNow & Active Directory, ITIL workflows, bridge-call escalation, and root-cause log analysis.'
      },
      {
        title: 'Distributed Data & Backend Systems',
        detail:
          'Automated PySpark, Airflow & Kafka pipelines on AWS S3 alongside Spring Boot & Node.js/Fastify REST APIs backed by PostgreSQL & MySQL.'
      },
      {
        title: 'Hybrid RAG & Real-Time 3D',
        detail:
          'Citation-verified Hybrid RAG retrieval (Praman-RAG) plus Unreal Engine 5 (C++/Blueprints) gameplay AI and 4.5+ years of Blender/Maya PBR production.'
      }
    ],
    stack: [
      'TCP/IP & CCNA',
      'ServiceNow & ITIL',
      'Active Directory',
      'Python & PySpark',
      'Kafka & Airflow',
      'Java & Spring Boot',
      'Hybrid RAG (CLLMSP)',
      'Unreal Engine 5'
    ],
    priorityProjects: ['praman-rag', 'sentinellake', 'sangeet', 'ue5-combat', 'verzeo-api']
  },
  {
    id: 'NOC',
    shortLabel: 'NOC & NETWORK SUPPORT',
    roleTitle: 'Network & NOC Support Engineer',
    headline: 'NETWORK & NOC PRODUCT SUPPORT ENGINEER | 24×7 OPERATIONS',
    heroBadge: 'CCNA CERTIFIED • TCP/IP • SERVICENOW • ACTIVE DIRECTORY • ITIL',
    summary:
      'MCA graduate (2026) targeting Network Product Support & NOC roles in Noida/Delhi NCR or Remote with CCNA fundamentals (TCP/IP, subnetting, DNS/DHCP, HTTP/HTTPS, LAN/WAN), ServiceNow ticketing, Active Directory, ITIL incident lifecycle, and 24×7 rotational shift readiness.',
    credentials: [
      'The Complete Networking Fundamentals Course (CCNA) — Verified',
      '24×7 Rotational Shift Readiness: P1/P2 Escalation, Bridge Calls & SLA Triage',
      'ServiceNow, Active Directory, ITIL Incident Management & Log RCA'
    ],
    pillars: [
      {
        title: '24×7 Incident & SLA Triage (ITIL)',
        detail:
          'Alarm & event correlation, P1/P2 severity classification, bridge-call coordination, ServiceNow ticket lifecycle documentation, and SLA-compliant escalation workflows.'
      },
      {
        title: 'Network & Protocol Diagnostics',
        detail:
          'TCP/IP packet flow, subnetting, DNS/DHCP resolution, HTTP/HTTPS status tracing, LAN/WAN connectivity checks, and Active Directory troubleshooting.'
      },
      {
        title: 'Service & Pipeline Reliability',
        detail:
          'Investigating backend/API defects, database bottlenecks, and distributed pipeline failures across Linux and Windows environments.'
      }
    ],
    stack: [
      'TCP/IP',
      'DNS / DHCP',
      'CCNA',
      'ServiceNow',
      'Active Directory',
      'ITIL',
      'P1/P2 Triage',
      'Linux / Windows'
    ],
    priorityProjects: ['sentinellake', 'praman-rag', 'verzeo-api', 'sangeet', 'ue5-combat']
  },
  {
    id: 'DATA',
    shortLabel: 'DATA ENGINEERING',
    roleTitle: 'Data Engineer',
    headline: 'DATA ENGINEER | PYTHON, PYSPARK, AIRFLOW, KAFKA & AWS S3',
    heroBadge: 'ETL/ELT PIPELINES • PYSPARK • APACHE KAFKA • AIRFLOW • AWS S3',
    summary:
      'Hands-on data engineering experience building automated ETL/ELT pipelines with Python, PySpark, Apache Airflow, Apache Kafka, PostgreSQL, and AWS S3—focusing on ingestion, normalization, deduplication, and self-healing observability.',
    credentials: [
      'SentinelLake Threat Data Platform — 4-Month End-to-End Lakehouse Build',
      'Top SQL 50 Badge on LeetCode — Complex Joins, Window Functions & Tuning',
      'Dockerized Reproducible Cloud Ingestion & Self-Healing Recovery Patterns'
    ],
    pillars: [
      {
        title: 'Distributed ETL/ELT & Streaming',
        detail:
          'Batch & stream ingestion via PySpark and Apache Kafka, DAG orchestration with Apache Airflow, and schema normalization/enrichment.'
      },
      {
        title: 'Data Quality & Self-Healing Recovery',
        detail:
          'Automated deduplication rules, anomaly/quality validation checks, pipeline observability metrics, and fault-tolerant retry/recovery workflows.'
      },
      {
        title: 'Cloud Storage & Relational Modeling',
        detail:
          'AWS S3 data lake partitioning, PostgreSQL/MySQL schema optimization, and Dockerized reproducible deployment.'
      }
    ],
    stack: [
      'Python',
      'PySpark',
      'Apache Airflow',
      'Apache Kafka',
      'AWS S3',
      'PostgreSQL',
      'ETL/ELT',
      'Docker'
    ],
    priorityProjects: ['sentinellake', 'praman-rag', 'verzeo-api', 'sangeet', 'ue5-combat']
  },
  {
    id: 'SDE',
    shortLabel: 'FULL-STACK & BACKEND',
    roleTitle: 'Full-Stack & Backend Engineer',
    headline: 'FULL-STACK & BACKEND ENGINEER | JAVA, SPRING BOOT, NEXT.JS & SQL',
    heroBadge: 'JAVA & SPRING BOOT • NEXT.JS • SOCKET.IO • 260+ LEETCODE',
    summary:
      'End-to-end software engineer experienced across requirements analysis, REST API design, real-time WebSocket architectures, relational database modeling, and agile Git workflows—backed by 260+ solved LeetCode DSA/SQL problems.',
    credentials: [
      'Java Backend Development Intern at Verzeo — Verified Certificate',
      '260+ LeetCode Problems Solved (C++ & SQL) • LC 75 & Top SQL 50',
      'Full-Stack Real-Time Architecture: Next.js, Fastify, Socket.io & Prisma'
    ],
    pillars: [
      {
        title: 'Backend & Microservice APIs',
        detail:
          'Java/Spring Boot and Node.js/Fastify REST API architecture, CRUD lifecycle management, JSON payload validation, and structured error handling.'
      },
      {
        title: 'Real-Time Full-Stack Systems',
        detail:
          'Next.js/React + TypeScript interfaces paired with Socket.io event-driven WebSockets, Redis state sync, and Prisma ORM.'
      },
      {
        title: 'Database Engineering & DSA',
        detail:
          'PostgreSQL & MySQL relational schema design, query optimization (Top SQL 50), and C++/Java algorithmic problem solving.'
      }
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Next.js / React',
      'TypeScript',
      'Node.js / Fastify',
      'Socket.io',
      'PostgreSQL / MySQL',
      'Prisma ORM'
    ],
    priorityProjects: ['sangeet', 'verzeo-api', 'praman-rag', 'sentinellake', 'ue5-combat']
  },
  {
    id: 'AIML',
    shortLabel: 'AI / RAG SYSTEMS',
    roleTitle: 'AI / RAG Systems Engineer',
    headline: 'AI / RAG SYSTEMS ENGINEER | HYBRID RAG & LLM SECURITY (CLLMSP)',
    heroBadge: 'CERTIFIED LLM SECURITY (CLLMSP) • HYBRID RAG • FASTAPI',
    summary:
      'Certified LLM Security Professional (CLLMSP) building grounded Hybrid RAG pipelines, citation-verified retrieval engines, and Python cloud workflows with rigorous prompt-injection defense and observability.',
    credentials: [
      'Certified LLM Security Professional (CLLMSP) — Verified Credential',
      'Creator of Praman-RAG — Citation-Grounded BM25 + Vector Retrieval Engine',
      'Python Cloud Observability, Data Quality Checks & FastAPI Diagnostics'
    ],
    pillars: [
      {
        title: 'Hybrid RAG & Citation Grounding',
        detail:
          'Combining dense vector embeddings with BM25 lexical search, cross-encoder reranking, and strict source-attributed answer synthesis (Praman-RAG).'
      },
      {
        title: 'LLM Security & Guardrails (CLLMSP)',
        detail:
          'Prompt-injection mitigation, context boundary enforcement, hallucination filtering, and secure API integration.'
      },
      {
        title: 'AI Data Ingestion & Diagnostics',
        detail:
          'Python document chunking pipelines, FastAPI inference endpoints, and cloud storage/telemetry logging.'
      }
    ],
    stack: [
      'Hybrid RAG',
      'CLLMSP Security',
      'Python',
      'FastAPI',
      'Vector + BM25',
      'Prompt Guardrails',
      'PostgreSQL',
      'Docker'
    ],
    priorityProjects: ['praman-rag', 'sentinellake', 'sangeet', 'verzeo-api', 'ue5-combat']
  },
  {
    id: '3D',
    shortLabel: '3D & UNREAL ENGINE 5',
    roleTitle: '3D Artist & Unreal Engine 5 Dev',
    headline: '3D ARTIST & UNREAL ENGINE 5 DEVELOPER | C++, BLUEPRINTS & BLENDER',
    heroBadge: '4.5+ YRS FREELANCE 3D • UNREAL ENGINE 5 (C++) • BLENDER & MAYA',
    summary:
      '4.5+ years of freelance 3D production and Unreal Engine 5 gameplay engineering—delivering modular C++/Blueprint mechanics, AI behavior trees, PBR asset optimization, and photorealistic visualization.',
    credentials: [
      'Game Developer — Unreal Engine Jaipur (C++ & Blueprints Gameplay/AI)',
      'Freelance 3D Artist (4.5+ Years) — Blender, Maya & Substance Painter',
      '60+ FPS Scene Profiling, Lighting Optimization & Game-Ready PBR Assets'
    ],
    pillars: [
      {
        title: 'UE5 Gameplay & AI Systems',
        detail:
          'Modular character movement, combat/interaction mechanics, AI Behavior Trees, physics triggers, and responsive HUD/UI systems in C++ & Blueprints.'
      },
      {
        title: 'Rendering & Frame-Rate Profiling',
        detail:
          'Scene lighting, Lumen/Nanite optimization, draw-call reduction, and frame-time profiling for smooth 60+ FPS performance.'
      },
      {
        title: 'PBR Modeling & Visualization',
        detail:
          'Hard-surface/environment modeling, UV unwrapping, PBR texturing (Blender, Maya, Substance Painter), and disciplined version control.'
      }
    ],
    stack: [
      'Unreal Engine 5',
      'C++ & Blueprints',
      'Blender',
      'Maya & Substance',
      'PBR & UV Workflows',
      'AI Behavior Trees',
      'Frame Profiling',
      'OpenGL'
    ],
    priorityProjects: ['ue5-combat', 'sangeet', 'praman-rag', 'sentinellake', 'verzeo-api']
  }
];

/**
 * 5 Core Technical Domain Cards (Schematics & Accordion)
 */
const DOMAIN_PILLARS = [
  {
    id: 'noc',
    num: '01',
    title: 'Network & NOC Ops',
    subtitle: 'CCNA • TCP/IP • DNS/DHCP • ServiceNow • ITIL',
    summary:
      'Foundational command of computer networking, subnetting, routing/switching, HTTP/HTTPS, ServiceNow ticketing, Active Directory, ITIL incident lifecycle, P1/P2 severity triage, and bridge-call escalation workflows for 24×7 rotational operations.',
    tags: ['TCP/IP & CCNA', 'DNS / DHCP', 'ServiceNow & ITIL', 'Active Directory', 'Root-Cause Analysis']
  },
  {
    id: 'backend',
    num: '02',
    title: 'Backend & REST APIs',
    subtitle: 'Java • Spring Boot • FastAPI • SQL',
    summary:
      'End-to-end backend module engineering, CRUD REST endpoint design, relational schema modeling, defect reproduction, and database query optimization across Java/Spring Boot, Python/FastAPI, PostgreSQL, and MySQL.',
    tags: ['Java & Spring Boot', 'Python & FastAPI', 'PostgreSQL & MySQL', 'REST & JSON', 'Docker']
  },
  {
    id: 'ue5',
    num: '03',
    title: 'Unreal Engine 5 Dev',
    subtitle: 'C++ • Blueprints • AI Behavior Trees',
    summary:
      'Gameplay systems engineering at Unreal Engine Jaipur: modular character locomotion, combat mechanics, AI behavior trees, physics interactions, and rendering/lighting profiling for consistent 60 FPS frame rates.',
    tags: ['Unreal Engine 5', 'C++ & Blueprints', 'AI Behavior Trees', 'Frame Profiling', 'Combat Systems']
  },
  {
    id: 'rag',
    num: '04',
    title: 'Pipelines & AI RAG',
    subtitle: 'Hybrid RAG • Kafka • Airflow • PySpark',
    summary:
      'Building citation-grounded Hybrid RAG retrieval engines (Praman-RAG) alongside fault-tolerant streaming & batch threat-intelligence pipelines (SentinelLake) using Apache Kafka, Airflow, PySpark, and AWS S3.',
    tags: ['Hybrid RAG', 'LLM Security (CLLMSP)', 'Apache Kafka', 'Apache Airflow', 'PySpark & AWS S3']
  },
  {
    id: 'art3d',
    num: '05',
    title: '3D Art & Visualization',
    subtitle: 'Blender • Maya • 4.5+ Yrs Client Delivery',
    summary:
      'Delivered high-precision 3D assets, shaders, lighting setups, and iterative revisions for international clients over 4.5+ years while maintaining strict scene optimization and version control discipline.',
    tags: ['Blender 3D', 'Autodesk Maya', 'Lighting & Shading', 'LOD Optimization', 'Version Control']
  }
];

const PROJECTS = [
  {
    id: 'praman-rag',
    num: '01',
    name: 'Praman-RAG',
    category: 'HYBRID AI RETRIEVAL & GROUNDED CITATIONS',
    status: 'PRODUCTION READY',
    repoUrl: 'https://github.com/sumit-raghuvanshi/praman-rag',
    description:
      'Citation-verified Hybrid RAG engine combining dense semantic vector search with sparse BM25 lexical matching and cross-encoder reranking to eliminate hallucinations and anchor every response to verifiable source chunks.',
    stack: ['Python', 'FastAPI', 'Hybrid Search (BM25 + Vector)', 'LLM Security', 'PostgreSQL']
  },
  {
    id: 'sentinellake',
    num: '02',
    name: 'SentinelLake',
    category: 'CYBER THREAT INTELLIGENCE DATA PLATFORM',
    status: 'ACTIVE REPO',
    repoUrl: 'https://github.com/sumit-raghuvanshi/SentinelLake',
    description:
      'Automated threat-intelligence ingestion and lakehouse pipeline built with Python, PySpark, Apache Airflow, and Kafka—featuring automated schema validation, AWS S3 storage layering, and self-healing failure recovery.',
    stack: ['Python', 'PySpark', 'Apache Airflow', 'Apache Kafka', 'Docker', 'AWS S3', 'PostgreSQL']
  },
  {
    id: 'sangeet',
    num: '03',
    name: 'Sangeet',
    category: 'REAL-TIME SOCIAL MUSIC PLATFORM',
    status: 'ACTIVE DEV',
    repoUrl: 'https://github.com/sumit-raghuvanshi/sangeet-OnWorking',
    description:
      'Low-latency social listening platform enabling synchronized playback rooms, live queue voting, and instant listener presence powered by Next.js, Node.js/Fastify, Socket.io, PostgreSQL, and Prisma.',
    stack: ['Next.js', 'Node.js / Fastify', 'Socket.io', 'PostgreSQL', 'Prisma', 'TypeScript']
  },
  {
    id: 'ue5-combat',
    num: '04',
    name: 'Unreal Engine 5 & 3D Production',
    category: 'REAL-TIME C++, BLUEPRINTS & 4.5+ YRS 3D',
    status: 'SHIPPED DEMO',
    repoUrl: 'https://github.com/sumit-raghuvanshi',
    description:
      'Engineered modular player movement, combo combat systems, enemy AI behavior trees, and PBR asset optimization in UE5, Blender, and Maya across 4.5+ years of freelance and studio production.',
    stack: ['Unreal Engine 5', 'C++', 'Blueprints', 'Blender & Maya', 'Performance Profiling']
  },
  {
    id: 'verzeo-api',
    num: '05',
    name: 'Verzeo Backend & Defect Triage',
    category: 'JAVA SPRING BOOT API & ROOT-CAUSE RCA',
    status: 'COMPLETED',
    repoUrl: 'https://github.com/sumit-raghuvanshi',
    description:
      'Developed and tested modular Java/Spring Boot REST endpoints integrated with normalized MySQL tables during Verzeo internship, conducting systematic defect reproduction, SQL validation, and technical RCA documentation.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'REST APIs', 'Defect Triage & RCA', 'Git']
  }
];

const POEMS = [
  {
    id: 'pahadon-se-packet-tak',
    num: '01',
    title: 'Pahadon Se Packet Tak',
    tag: 'HIMACHAL & NETWORKS',
    date: 'Chamba • 2026',
    lines: [
      'Chamba ki thandi hawaon se nikla ek khwab purana hai,',
      'Har toote hue signal ko phir se manzil tak pahunchana hai.',
      'Kabhi routers ki lights mein raat bhar jaag kar dekha,',
      'Har ek packet ke peeche chhupa ek naya fasana hai.'
    ]
  },
  {
    id: 'neend-aur-naya-frame',
    num: '02',
    title: 'Neend Aur Naya Frame',
    tag: '3D & GAME DEV',
    date: 'Midnight Render • 2026',
    lines: [
      'Saath FPS ki talaash mein kai raatein guzar gayin,',
      'Shaders aur shadows ke beech khwahishein bikhar gayin.',
      'Jab render complete hua aur screen par roshni aayi,',
      'Laga jaise thakan saari ek naye frame mein nikhar gayi.'
    ]
  },
  {
    id: 'error-404-sukoon',
    num: '03',
    title: 'Error 404: Sukoon',
    tag: 'CODE & PHILOSOPHY',
    date: 'Terminal Logs • 2025',
    lines: [
      'Duniya ke har server par humne apna pata dhoondha,',
      'Har log file ki gehrai mein sukoon ka rasta dhoondha.',
      'Jawab mila ki khamoshi hi sabse tez protocol hai,',
      'Jab shor thama toh apne hi dil mein khuda dhoondha.'
    ]
  },
  {
    id: 'khamoshi-ka-server',
    num: '04',
    title: 'Khamoshi Ka Server',
    tag: 'NOC & NIGHT SHIFT',
    date: '03:15 AM Watch • 2026',
    lines: [
      'Jab shehar sota hai tab alarms ki ghanti bajti hai,',
      'Green aur red lights ke beech zimmedari sajti hai.',
      'Koi dekhe ya na dekhe uptime ki yeh jung roz ki,',
      'Hamari mehnat se hi toh digital duniya chalti hai.'
    ]
  },
  {
    id: 'kavi-aur-code',
    num: '05',
    title: 'Kavi Aur Code',
    tag: 'IDENTITY',
    date: 'Dehradun to Chamba',
    lines: [
      'Ek haath mein C++ ke pointers, doosre mein kalam ki syahi hai,',
      'Logic aur jazbaat dono ne milkar yeh duniya banayi hai.',
      'Main sirf bugs fix nahi karta, ehsaas bhi likhta hoon,',
      'Meri har line mein mere pahadon ki sacchai hai.'
    ]
  }
];

const NAV_ITEMS = [
  { label: 'Tracks', href: '#tracks' },
  { label: 'Profile', href: '#about' },
  { label: 'Matrix & Sim', href: '#matrix' },
  { label: 'Builds', href: '#projects' }
];

export default function App() {
  // Theme State ('dark' | 'light')
  const [theme, setTheme] = useState('dark');
  const isDark = theme === 'dark';

  // Fixed Navbar Frosted Glass Scroll State (`window.scrollY > 24`)
  const [isScrolled, setIsScrolled] = useState(false);

  // Browser Full-Screen State
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Mobile Menu Drawer State
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Standalone Page View State ('portfolio' | 'poetry')
  const [activePage, setActivePage] = useState('portfolio');

  // Career Track Switcher State ('ALL' | 'NOC' | 'DATA' | 'SDE' | 'AIML' | '3D')
  const [activeDomainId, setActiveDomainId] = useState('ALL');

  // Whip Replay Seed
  const [replaySeed, setReplaySeed] = useState(0);

  // Interactive Accordion & Diagnostic Simulator States
  const [openAccordion, setOpenAccordion] = useState(0);
  const [simMode, setSimMode] = useState('noc'); // 'noc' | 'rag' | 'pipeline'
  const [selectedProjectId, setSelectedProjectId] = useState('praman-rag');
  const [simTick, setSimTick] = useState(0);
  const [simFaultInjected, setSimFaultInjected] = useState(false);

  // Poetry Page States
  const [poemFilter, setPoemFilter] = useState('ALL');
  const [copiedId, setCopiedId] = useState(null);

  // Floating Pill Navbar Hover Indicator State
  const navContainerRef = useRef(null);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });

  // Interactive Hire Me Modal States
  const [hireModalOpen, setHireModalOpen] = useState(false);
  const [hireTrack, setHireTrack] = useState('Network / NOC Support Engineer');
  const [hireNote, setHireNote] = useState('');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Detect scroll position (`window.scrollY > 24`) for frosted glass morphism
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () =>
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const handleNavHover = (e) => {
    const container = navContainerRef.current;
    if (!container) return;
    const targetRect = e.currentTarget.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    setPillStyle({
      left: targetRect.left - containerRect.left,
      width: targetRect.width,
      opacity: 1
    });
  };

  const handleNavLeave = () => {
    setPillStyle((prev) => ({ ...prev, opacity: 0 }));
  };

  const activeDomain =
    CAREER_DOMAINS.find((d) => d.id === activeDomainId) || CAREER_DOMAINS[0];

  // Dynamically order projects based on selected Career Track
  const orderedProjects = [...PROJECTS].sort((a, b) => {
    const idxA = activeDomain.priorityProjects.indexOf(a.id);
    const idxB = activeDomain.priorityProjects.indexOf(b.id);
    return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
  });

  // Top 3 primary projects highlighted for the active Career Track
  const highlightedProjectIds = activeDomain.priorityProjects.slice(0, 3);

  const activeProject =
    orderedProjects.find((p) => p.id === selectedProjectId) || orderedProjects[0];

  // Switch Career Track / Domain Lens
  const handleSelectDomain = (domainId) => {
    setActiveDomainId(domainId);
    const domainObj =
      CAREER_DOMAINS.find((d) => d.id === domainId) || CAREER_DOMAINS[0];
    if (domainObj.priorityProjects.length > 0) {
      setSelectedProjectId(domainObj.priorityProjects[0]);
    }
    const accordionMap = {
      ALL: 0,
      NOC: 0,
      DATA: 3,
      SDE: 1,
      AIML: 3,
      '3D': 2
    };
    setOpenAccordion(accordionMap[domainId] ?? 0);

    if (domainId === 'NOC') setSimMode('noc');
    else if (domainId === 'AIML') setSimMode('rag');
    else if (domainId === 'DATA') setSimMode('pipeline');
  };

  // Switch between Portfolio and Dedicated Poetry Page
  const navigateToPage = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    setReplaySeed((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Copy helper without alert()
  const handleCopyText = (id, text) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  // Reset simulator state when mode changes
  useEffect(() => {
    setSimTick(0);
    setSimFaultInjected(false);
  }, [simMode]);

  // Close Hire Me Modal & Mobile Menu on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setHireModalOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredPoems =
    poemFilter === 'ALL'
      ? POEMS
      : POEMS.filter((p) => p.tag.includes(poemFilter));

  const renderDomainIcon = (id) => {
    switch (id) {
      case 'NOC':
        return <Network className="w-3.5 h-3.5 shrink-0" />;
      case 'DATA':
        return <Database className="w-3.5 h-3.5 shrink-0" />;
      case 'SDE':
        return <Code2 className="w-3.5 h-3.5 shrink-0" />;
      case 'AIML':
        return <Cpu className="w-3.5 h-3.5 shrink-0" />;
      case '3D':
        return <Box className="w-3.5 h-3.5 shrink-0" />;
      default:
        return <Layers className="w-3.5 h-3.5 shrink-0" />;
    }
  };

  const openHireModalWithCurrentTrack = () => {
    setMobileMenuOpen(false);
    if (activeDomainId !== 'ALL') {
      setHireTrack(activeDomain.roleTitle);
    }
    setHireModalOpen(true);
  };

  const mailtoInquiryHref = `mailto:36sraghuvasnhi@gmail.com?subject=${encodeURIComponent(
    `Hiring Opportunity — ${hireTrack} (Sumit Raghuvanshi)`
  )}&body=${encodeURIComponent(
    hireNote.trim()
      ? hireNote
      : `Hi Sumit,\n\nWe reviewed your portfolio (https://sumit-raghuvanshi.github.io/) for the ${hireTrack} role and would love to connect.\n\nBest regards,`
  )}`;

  // Semantic Theme Tokens (No stray full-width border-t/border-b lines to keep mobile rendering crisp)
  const pageSurface = isDark
    ? 'bg-[#080808] text-[#F4F4F2]'
    : 'bg-[#F7F6F2] text-[#111111]';
  const altSectionSurface = isDark
    ? 'bg-[#0C0C0C]'
    : 'bg-[#EFECE6]';
  const cardSurface = isDark
    ? 'bg-[#111111] border-white/12 text-white'
    : 'bg-white border-black/10 text-[#111111] shadow-[0_8px_28px_rgba(17,17,17,0.05)]';
  const innerCardSurface = isDark
    ? 'bg-[#090909] border-white/10'
    : 'bg-[#F7F6F2] border-black/10';
  const borderDivider = isDark ? 'border-white/10' : 'border-black/10';
  const textMuted = isDark ? 'text-white/75' : 'text-[#111111]/75';
  const textSubtle = isDark ? 'text-white/50' : 'text-[#111111]/55';
  const chipBg = isDark
    ? 'bg-[#181818] border-white/12 text-white/85'
    : 'bg-[#F2EFE9] border-black/10 text-[#111111]/85';

  return (
    <div
      className={`w-full min-h-screen font-sans-body selection:bg-[#FF2A00] selection:text-white transition-colors duration-300 ${pageSurface}`}
    >
      <style>{EDITORIAL_STYLES}</style>

      {/* =====================================================================
          DESKTOP RIGHT-EDGE SLIDE-OUT "HIRE ME" PILL HANDLE
         ===================================================================== */}
      <button
        onClick={openHireModalWithCurrentTrack}
        aria-label="Open Hire Me Panel"
        className={`hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 group items-center border-l border-t border-b rounded-l-2xl shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-all duration-300 ease-out cursor-pointer overflow-hidden ${
          isDark
            ? 'bg-[#111111]/95 hover:bg-[#FF2A00] text-white border-white/20 hover:border-[#FF2A00]'
            : 'bg-white/95 hover:bg-[#FF2A00] text-[#111111] hover:text-white border-black/15 hover:border-[#FF2A00]'
        }`}
      >
        <div className="py-3.5 px-2.5 flex flex-col items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#FF2A00] group-hover:bg-white animate-pulse" />
          <span
            style={{ writingMode: 'vertical-rl' }}
            className="rotate-180 font-mono-code text-[10px] font-bold uppercase tracking-[0.22em] whitespace-nowrap"
          >
            HIRE ME
          </span>
        </div>

        <div className="max-w-0 opacity-0 group-hover:max-w-[190px] group-hover:opacity-100 group-hover:pr-4 transition-all duration-300 ease-out overflow-hidden whitespace-nowrap text-left">
          <div className="text-[11px] font-bold uppercase tracking-wider">
            Noida / NCR / Remote
          </div>
          <div className="text-[10px] font-mono-code opacity-90">
            24×7 Shifts • Connect ↗
          </div>
        </div>
      </button>

      {/* =====================================================================
          MOBILE BOTTOM-RIGHT FLOATING "HIRE ME" PILL BUTTON (< md)
         ===================================================================== */}
      <button
        onClick={openHireModalWithCurrentTrack}
        aria-label="Hire Sumit Raghuvanshi"
        className="md:hidden fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#FF2A00] hover:bg-[#e02400] text-white text-xs font-mono-code font-bold uppercase tracking-wider shadow-[0_10px_28px_rgba(255,42,0,0.45)] active:scale-95 transition cursor-pointer"
      >
        <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
        <span>Hire Me</span>
      </button>

      {/* =====================================================================
          INTERACTIVE "HIRE ME" & QUICK-COPY PORTFOLIO URL MODAL
         ===================================================================== */}
      {hireModalOpen && (
        <div
          onClick={() => setHireModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg rounded-3xl p-5 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.75)] relative border my-auto transition-colors ${
              isDark
                ? 'bg-[#101010] border-white/15 text-white'
                : 'bg-white border-black/15 text-[#111111]'
            }`}
          >
            <button
              onClick={() => setHireModalOpen(false)}
              aria-label="Close Hire Me Modal"
              className={`absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-full flex items-center justify-center transition cursor-pointer ${
                isDark
                  ? 'bg-white/10 hover:bg-[#FF2A00] text-white'
                  : 'bg-black/8 hover:bg-[#FF2A00] text-[#111111] hover:text-white'
              }`}
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-[10px] sm:text-[11px] font-mono-code font-bold uppercase">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>IMMEDIATE JOINER • NOIDA/NCR • REMOTE • 24×7 SHIFTS</span>
            </div>

            <h3 className="mt-3 font-serif-display text-2xl sm:text-3xl font-black">
              Hire <span className="text-[#FF2A00]">Sumit Raghuvanshi</span>
            </h3>
            <p className={`mt-1.5 text-xs sm:text-sm ${textMuted}`}>
              MCA (2026) &amp; BCA (2024), Graphic Era Hill University • From Chamba, HP • Ready for Noida/Delhi NCR, Remote &amp; 24×7 rotational operations.
            </p>

            {/* Quick-Copy Live Portfolio URL Bar */}
            <div
              className={`mt-4 p-3 rounded-2xl border flex items-center justify-between gap-2 ${innerCardSurface}`}
            >
              <div className="min-w-0">
                <div
                  className={`text-[10px] font-mono-code flex items-center gap-1 ${textSubtle}`}
                >
                  <ExternalLink className="w-3 h-3 text-[#FF2A00]" />
                  <span>LIVE PORTFOLIO URL</span>
                </div>
                <div className="text-xs font-mono-code truncate mt-0.5 font-semibold">
                  https://sumit-raghuvanshi.github.io/
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopyText('portfolio-url', 'https://sumit-raghuvanshi.github.io/')
                }
                className="px-3 py-1.5 rounded-lg text-[11px] font-mono-code font-bold bg-[#FF2A00] hover:bg-[#e02400] text-white shrink-0 transition cursor-pointer inline-flex items-center gap-1"
              >
                {copiedId === 'portfolio-url' ? (
                  <>
                    <Check className="w-3 h-3" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy URL</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Role Track Selector */}
            <div className="mt-4">
              <label
                className={`block text-[10px] font-mono-code uppercase tracking-wider mb-2 ${textSubtle}`}
              >
                SELECT TARGET ROLE
              </label>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'Network / NOC Support Engineer',
                  'Data Engineer (PySpark / Kafka)',
                  'Full-Stack & Backend Engineer',
                  'AI / RAG Systems Engineer',
                  '3D & Unreal Engine 5 Developer'
                ].map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setHireTrack(role)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-mono-code transition cursor-pointer ${
                      hireTrack === role
                        ? 'bg-[#FF2A00] text-white font-bold'
                        : isDark
                        ? 'bg-[#181818] text-white/75 hover:text-white border border-white/10'
                        : 'bg-[#F3F1EC] text-[#111111]/80 hover:text-[#111111] border border-black/10'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            {/* Direct Contact Copy Cards */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div
                className={`p-3 rounded-2xl border flex items-center justify-between gap-2 ${innerCardSurface}`}
              >
                <div className="min-w-0">
                  <div
                    className={`text-[10px] font-mono-code flex items-center gap-1 ${textSubtle}`}
                  >
                    <Mail className="w-3 h-3 text-[#FF2A00]" />
                    <span>EMAIL</span>
                  </div>
                  <div className="text-xs font-mono-code truncate mt-0.5 font-medium">
                    36sraghuvasnhi@gmail.com
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyText('hire-email', '36sraghuvasnhi@gmail.com')
                  }
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono-code shrink-0 transition cursor-pointer ${
                    isDark
                      ? 'bg-white/10 hover:bg-[#FF2A00] text-white'
                      : 'bg-black/10 hover:bg-[#FF2A00] text-[#111111] hover:text-white'
                  }`}
                >
                  {copiedId === 'hire-email' ? 'Copied!' : 'Copy'}
                </button>
              </div>

              <div
                className={`p-3 rounded-2xl border flex items-center justify-between gap-2 ${innerCardSurface}`}
              >
                <div>
                  <div
                    className={`text-[10px] font-mono-code flex items-center gap-1 ${textSubtle}`}
                  >
                    <Phone className="w-3 h-3 text-[#FF2A00]" />
                    <span>PHONE / WHATSAPP</span>
                  </div>
                  <div className="text-xs font-mono-code mt-0.5 font-medium">
                    +91 9690054352
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyText('hire-phone', '+91 9690054352')}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono-code shrink-0 transition cursor-pointer ${
                    isDark
                      ? 'bg-white/10 hover:bg-[#FF2A00] text-white'
                      : 'bg-black/10 hover:bg-[#FF2A00] text-[#111111] hover:text-white'
                  }`}
                >
                  {copiedId === 'hire-phone' ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Social Profiles Quick Strip */}
            <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-mono-code">
              <a
                href="https://github.com/sumit-raghuvanshi"
                target="_blank"
                rel="noopener noreferrer"
                className={`px-3 py-1.5 rounded-xl border inline-flex items-center gap-1 hover:border-[#FF2A00] transition ${innerCardSurface}`}
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 text-[#FF2A00]" />
              </a>
              <a
                href="https://www.linkedin.com/in/sumit-raghuvanshi-75a3253a7"
                target="_blank"
                rel="noopener noreferrer"
                className={`px-3 py-1.5 rounded-xl border inline-flex items-center gap-1 hover:border-[#FF2A00] transition ${innerCardSurface}`}
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-[#FF2A00]" />
              </a>
              <a
                href="https://leetcode.com/u/Sumit_Raghuvanshi/"
                target="_blank"
                rel="noopener noreferrer"
                className={`px-3 py-1.5 rounded-xl border inline-flex items-center gap-1 hover:border-[#FF2A00] transition ${innerCardSurface}`}
              >
                <span>LeetCode (260+)</span>
                <ArrowUpRight className="w-3 h-3 text-[#FF2A00]" />
              </a>
            </div>

            {/* Optional Quick Note Box */}
            <div className="mt-4">
              <label
                className={`block text-[10px] font-mono-code uppercase tracking-wider mb-1.5 ${textSubtle}`}
              >
                OPTIONAL MESSAGE FOR SUMIT
              </label>
              <textarea
                rows={2}
                value={hireNote}
                onChange={(e) => setHireNote(e.target.value)}
                placeholder={`Hi Sumit, we'd like to schedule an interview for ${hireTrack}...`}
                className={`w-full rounded-xl border focus:border-[#FF2A00] focus:outline-none p-3 text-xs resize-none ${
                  isDark
                    ? 'bg-[#090909] border-white/15 text-white placeholder:text-white/35'
                    : 'bg-[#F7F6F2] border-black/15 text-[#111111] placeholder:text-black/40'
                }`}
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <span
                className={`inline-flex items-center gap-1.5 text-[11px] font-mono-code ${textSubtle}`}
              >
                <MapPin className="w-3.5 h-3.5 text-[#FF2A00]" />
                <span>Chamba, HP • Open to Noida/NCR</span>
              </span>

              <a
                href={mailtoInquiryHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF2A00] hover:bg-[#e02400] text-white text-xs font-bold uppercase tracking-wider transition shadow-lg"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Inquiry via Email</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          1. FIXED TOP FULL-WIDTH PILL NAVBAR + SCROLL FROSTED GLASS EFFECT
         ===================================================================== */}
      <header className="fixed top-0 left-0 right-0 z-40 w-full pt-3 px-3 sm:px-6 lg:px-10 pointer-events-none">
        <div
          className={`w-full max-w-[1600px] mx-auto pointer-events-auto rounded-full px-3.5 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-3 border transition-all duration-300 ${
            isScrolled
              ? isDark
                ? 'bg-[#0B0B0B]/65 backdrop-blur-2xl backdrop-saturate-150 border-white/20 shadow-[0_18px_48px_rgba(0,0,0,0.75)] ring-1 ring-white/10'
                : 'bg-white/65 backdrop-blur-2xl backdrop-saturate-150 border-black/15 shadow-[0_16px_40px_rgba(17,17,17,0.12)] ring-1 ring-black/5'
              : isDark
              ? 'bg-[#0D0D0D]/85 backdrop-blur-md border-white/12 shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
              : 'bg-white/90 backdrop-blur-md border-black/12 shadow-[0_10px_28px_rgba(17,17,17,0.06)]'
          }`}
        >
          {/* Brand Monogram + Crimson Dot */}
          <button
            onClick={() => navigateToPage('portfolio')}
            className="flex items-center gap-2 text-left font-extrabold tracking-[0.1em] sm:tracking-[0.14em] text-[11px] sm:text-sm uppercase hover:text-[#FF2A00] transition cursor-pointer whitespace-nowrap min-w-0"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF2A00] shrink-0 shadow-[0_0_10px_#FF2A00]" />
            <span className="truncate">
              SUMIT <span className="text-[#FF2A00]">RAGHUVANSHI</span>
            </span>
          </button>

          {/* Desktop Center Sliding Pill Links */}
          {activePage === 'portfolio' ? (
            <nav
              ref={navContainerRef}
              onMouseLeave={handleNavLeave}
              className={`hidden lg:flex items-center relative border rounded-full p-1 ${
                isDark
                  ? 'bg-white/[0.03] border-white/10'
                  : 'bg-black/[0.03] border-black/10'
              }`}
            >
              <span
                style={{
                  transform: `translateX(${pillStyle.left}px)`,
                  width: `${pillStyle.width}px`,
                  opacity: pillStyle.opacity
                }}
                className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-[#FF2A00]/20 border border-[#FF2A00]/40 transition-all duration-200 ease-out"
              />

              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onMouseEnter={handleNavHover}
                  className={`relative z-10 px-4 py-1.5 rounded-full text-[11px] font-mono-code font-semibold tracking-[0.14em] uppercase transition-colors ${
                    isDark
                      ? 'text-white/75 hover:text-white'
                      : 'text-[#111111]/75 hover:text-[#111111]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          ) : (
            <button
              onClick={() => navigateToPage('portfolio')}
              className={`hidden lg:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border text-[11px] font-mono-code uppercase tracking-wider transition cursor-pointer ${
                isDark
                  ? 'bg-white/5 hover:bg-white/10 border-white/10 text-white'
                  : 'bg-black/5 hover:bg-black/10 border-black/10 text-[#111111]'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#FF2A00]" />
              <span>Back to Engineering Portfolio</span>
            </button>
          )}

          {/* Right Controls: Full-Screen + Dark/Light + Poetry Toggle + Hire Me + Mobile Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit Full Screen' : 'Enter Full Screen'}
              title={isFullscreen ? 'Exit Full Screen' : 'Enter Full Screen'}
              className={`hidden sm:flex w-9 h-9 rounded-full border items-center justify-center transition cursor-pointer ${
                isDark
                  ? 'bg-white/8 hover:bg-white/15 border-white/12 text-white/85 hover:text-white'
                  : 'bg-black/6 hover:bg-black/12 border-black/12 text-[#111111]'
              }`}
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4 text-[#FF2A00]" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>

            <button
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition cursor-pointer ${
                isDark
                  ? 'bg-white/8 hover:bg-white/15 border-white/12 text-amber-300'
                  : 'bg-black/6 hover:bg-black/12 border-black/12 text-[#111111]'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() =>
                navigateToPage(
                  activePage === 'portfolio' ? 'poetry' : 'portfolio'
                )
              }
              className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] font-mono-code font-bold tracking-wider transition cursor-pointer ${
                activePage === 'poetry'
                  ? 'bg-[#FF2A00] text-white'
                  : isDark
                  ? 'bg-white/8 hover:bg-white/15 border border-white/12 text-white'
                  : 'bg-black/6 hover:bg-black/12 border border-black/12 text-[#111111]'
              }`}
            >
              <Feather className="w-3 h-3 text-[#FF2A00]" />
              <span className="hidden sm:inline">
                {activePage === 'poetry' ? 'Portfolio' : 'Poetry'}
              </span>
            </button>

            <button
              onClick={openHireModalWithCurrentTrack}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FF2A00] hover:bg-[#e02400] text-white text-[11px] font-mono-code font-bold uppercase tracking-wider transition shadow-[0_0_20px_rgba(255,42,0,0.3)] cursor-pointer"
            >
              <Briefcase className="w-3 h-3" />
              <span>Hire Me</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Mobile Navigation Drawer"
              className={`lg:hidden w-9 h-9 rounded-full border flex items-center justify-center transition cursor-pointer ${
                isDark
                  ? 'bg-white/8 hover:bg-white/15 border-white/12 text-white'
                  : 'bg-black/6 hover:bg-black/12 border-black/12 text-[#111111]'
              }`}
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            className={`lg:hidden w-full max-w-[1600px] mx-auto mt-2 pointer-events-auto rounded-3xl border p-4 shadow-2xl backdrop-blur-2xl backdrop-saturate-150 transition-colors ${
              isDark
                ? 'bg-[#101010]/85 border-white/15 text-white'
                : 'bg-white/85 border-black/15 text-[#111111]'
            }`}
          >
            <div className="grid grid-cols-2 gap-2">
              {activePage === 'portfolio' ? (
                NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-mono-code font-bold uppercase tracking-wider transition ${
                      isDark
                        ? 'bg-white/5 hover:bg-[#FF2A00]/20 text-white'
                        : 'bg-black/5 hover:bg-[#FF2A00]/15 text-[#111111]'
                    }`}
                  >
                    {item.label}
                  </a>
                ))
              ) : (
                <button
                  onClick={() => navigateToPage('portfolio')}
                  className={`col-span-2 px-3.5 py-2.5 rounded-xl text-xs font-mono-code font-bold uppercase tracking-wider text-left flex items-center gap-2 ${
                    isDark ? 'bg-white/5 text-white' : 'bg-black/5 text-[#111111]'
                  }`}
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-[#FF2A00]" />
                  <span>Back to Engineering Portfolio</span>
                </button>
              )}

              <button
                onClick={() =>
                  navigateToPage(
                    activePage === 'portfolio' ? 'poetry' : 'portfolio'
                  )
                }
                className={`px-3.5 py-2.5 rounded-xl text-xs font-mono-code font-bold uppercase tracking-wider text-left flex items-center gap-2 cursor-pointer ${
                  isDark
                    ? 'bg-white/5 hover:bg-white/10 text-white'
                    : 'bg-black/5 hover:bg-black/10 text-[#111111]'
                }`}
              >
                <Feather className="w-3.5 h-3.5 text-[#FF2A00]" />
                <span>{activePage === 'poetry' ? 'Portfolio' : 'Poetry (5)'}</span>
              </button>

              <button
                onClick={toggleTheme}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-mono-code font-bold uppercase tracking-wider text-left flex items-center gap-2 cursor-pointer ${
                  isDark
                    ? 'bg-white/5 hover:bg-white/10 text-amber-300'
                    : 'bg-black/5 hover:bg-black/10 text-[#111111]'
                }`}
              >
                {isDark ? (
                  <>
                    <Sun className="w-3.5 h-3.5" />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>

              <button
                onClick={openHireModalWithCurrentTrack}
                className="col-span-2 mt-1 px-4 py-3 rounded-xl bg-[#FF2A00] text-white text-xs font-mono-code font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Hire Sumit Raghuvanshi</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          STANDALONE POETRY PAGE ('KAVI & CODE' — 5 ORIGINAL POEMS)
         ===================================================================== */}
      {activePage === 'poetry' ? (
        <main className="w-full min-h-screen pt-20">
          {/* Crimson Kavi Masthead */}
          <section className="hero-crimson-surface w-full py-14 sm:py-24 px-4 sm:px-8 lg:px-12">
            <div className="max-w-[1600px] mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <button
                  onClick={() => navigateToPage('portfolio')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/25 hover:bg-black/40 text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Portfolio</span>
                </button>
                <span className="font-mono-code text-[11px] sm:text-xs uppercase tracking-[0.22em] text-white/90">
                  KAVI // ANTHOLOGY • 05 ORIGINAL VERSES
                </span>
              </div>

              <h1
                style={{ fontSize: 'clamp(2rem, 7.2vw, 7rem)' }}
                className="font-serif-display font-black uppercase tracking-tight leading-[1.05] text-white"
              >
                <WhipText
                  word="KAVI & CODE"
                  replaySeed={replaySeed}
                  secondWordClass="text-black/85"
                />
              </h1>

              <p className="mt-5 max-w-2xl text-sm sm:text-base text-white/95 leading-relaxed">
                Between late-night NOC incident watches, C++ frame optimizations, and
                Chamba&apos;s mountain silence—five original Hindi &amp; Hinglish poems
                written by <strong className="font-bold">Sumit Raghuvanshi</strong>.
              </p>
            </div>
          </section>

          {/* Filter Pills & 5 Poems Manuscript Grid */}
          <section className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-20">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
              <div className="flex flex-wrap items-center gap-2">
                {['ALL', 'HIMACHAL', 'CODE', 'NOC', '3D', 'IDENTITY'].map(
                  (filter) => (
                    <button
                      key={filter}
                      onClick={() => setPoemFilter(filter)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-mono-code uppercase tracking-wider transition cursor-pointer ${
                        poemFilter === filter
                          ? 'bg-[#FF2A00] text-white font-bold'
                          : isDark
                          ? 'bg-[#121212] text-white/70 hover:text-white border border-white/10'
                          : 'bg-white text-[#111111]/75 hover:text-[#111111] border border-black/10'
                      }`}
                    >
                      {filter}
                    </button>
                  )
                )}
              </div>
              <span className={`text-xs font-mono-code ${textSubtle}`}>
                Showing {filteredPoems.length} of {POEMS.length} poems
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {filteredPoems.map((poem) => (
                <article
                  key={poem.id}
                  className={`border hover:border-[#FF2A00]/60 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition group ${cardSurface}`}
                >
                  <div>
                    <div
                      className={`flex items-center justify-between text-xs font-mono-code mb-4 ${textSubtle}`}
                    >
                      <span className="text-[#FF2A00] font-bold">
                        VERSE {poem.num} // {poem.tag}
                      </span>
                      <span>{poem.date}</span>
                    </div>

                    <h2 className="font-serif-display text-2xl sm:text-3xl font-bold mb-6">
                      <WhipText word={poem.title} replaySeed={replaySeed} />
                    </h2>

                    <div
                      className={`space-y-2.5 text-base sm:text-lg font-serif-display italic leading-relaxed border-l-2 border-[#FF2A00] pl-4 ${
                        isDark ? 'text-white/90' : 'text-[#111111]/90'
                      }`}
                    >
                      {poem.lines.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-4 flex items-center justify-between">
                    <span className={`text-xs font-mono-code ${textSubtle}`}>
                      — Sumit Raghuvanshi
                    </span>
                    <button
                      onClick={() =>
                        handleCopyText(
                          poem.id,
                          `${poem.title}\n\n${poem.lines.join('\n')}\n— Sumit Raghuvanshi`
                        )
                      }
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                        isDark
                          ? 'bg-white/10 hover:bg-[#FF2A00] text-white'
                          : 'bg-black/8 hover:bg-[#FF2A00] text-[#111111] hover:text-white'
                      }`}
                    >
                      {copiedId === poem.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Verse Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Sher</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      ) : (
        /* =====================================================================
           MAIN ENGINEERING PORTFOLIO VIEW
           ===================================================================== */
        <main className="w-full pt-20">
          {/* ===================================================================
              HERO SECTION — CRIMSON EDITORIAL MASTHEAD
             =================================================================== */}
          <section className="hero-crimson-surface relative w-full min-h-[calc(100svh-5rem)] flex flex-col justify-between py-10 sm:py-14 px-4 sm:px-8 lg:px-12">
            {/* Top Role Metadata Strip */}
            <div className="max-w-[1600px] mx-auto w-full flex flex-wrap items-center justify-between gap-2 sm:gap-3 text-[10px] sm:text-[11px] font-mono-code uppercase tracking-[0.14em] sm:tracking-[0.22em] text-white/95">
              <span>MCA &apos;26 &amp; BCA &apos;24 • GRAPHIC ERA HILL UNIVERSITY</span>
              <span className="hidden md:inline">•</span>
              <span>CHAMBA, HP • OPEN TO NOIDA/NCR, REMOTE &amp; 24×7 SHIFTS</span>
              <span className="hidden md:inline">•</span>
              <span>{activeDomain.roleTitle.toUpperCase()}</span>
            </div>

            {/* Centerpiece Monumental Typography */}
            <div className="max-w-[1600px] mx-auto w-full my-8 sm:my-12 text-center overflow-hidden">
              <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 rounded-full bg-black/25 text-[9px] sm:text-xs font-mono-code uppercase tracking-[0.14em] sm:tracking-[0.22em] text-white mb-5 sm:mb-6 max-w-full">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{activeDomain.heroBadge}</span>
              </div>

              <h1
                style={{
                  fontSize: 'clamp(1.22rem, 5.9vw, 6.8rem)'
                }}
                className="w-full font-serif-display font-black uppercase tracking-[-0.02em] leading-[1.12] text-white drop-shadow-[0_14px_28px_rgba(0,0,0,0.22)]"
              >
                <WhipText
                  word="SUMIT RAGHUVANSHI"
                  replaySeed={replaySeed}
                  secondWordClass="underline decoration-black/45 decoration-2 sm:decoration-4 underline-offset-4 sm:underline-offset-8"
                />
              </h1>
            </div>

            {/* Bottom Hero Editorial Grid */}
            <div className="max-w-[1600px] mx-auto w-full pt-6 sm:pt-8 border-t border-white/25 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7">
                <div className="text-[10px] sm:text-[11px] font-mono-code uppercase tracking-[0.16em] text-black/85 font-bold mb-2">
                  ACTIVE TRACK // {activeDomain.headline}
                </div>
                <p className="text-sm sm:text-lg font-medium text-white leading-relaxed">
                  {activeDomain.summary}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2 sm:gap-2.5">
                <button
                  onClick={openHireModalWithCurrentTrack}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#080808] hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer"
                >
                  <span>Hire Sumit</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FF2A00]" />
                </button>
                <a
                  href="#tracks"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-black/25 hover:bg-black/40 text-white text-xs font-bold uppercase tracking-wider transition"
                >
                  <span>Career Tracks</span>
                </a>
                <a
                  href="https://github.com/sumit-raghuvanshi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-black/25 hover:bg-black/40 text-white text-xs font-bold uppercase tracking-wider transition"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://leetcode.com/u/Sumit_Raghuvanshi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-black/25 hover:bg-black/40 text-white text-xs font-bold uppercase tracking-wider transition"
                >
                  <span>LeetCode (260+)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => navigateToPage('poetry')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-[#080808] hover:bg-white/90 text-xs font-bold uppercase tracking-wider transition cursor-pointer"
                >
                  <Feather className="w-3.5 h-3.5 text-[#FF2A00]" />
                  <span>Poetry (5)</span>
                </button>
              </div>
            </div>
          </section>

          {/* ===================================================================
              CAREER TRACK SWITCHER PILLS & TOP MATCHING BUILDS
             =================================================================== */}
          <section
            id="tracks"
            className={`w-full py-14 sm:py-20 px-4 sm:px-8 lg:px-12 transition-colors scroll-mt-24 ${altSectionSurface}`}
          >
            <div className="max-w-[1600px] mx-auto">
              {/* Career Track Switcher Header & 6 Pills */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8">
                <div>
                  <span className="text-xs font-mono-code uppercase tracking-[0.25em] text-[#FF2A00] block mb-2">
                    00 // CAREER TRACK LENS
                  </span>
                  <h2 className="font-serif-display text-2xl sm:text-4xl font-black uppercase tracking-tight">
                    SELECT ROLE TRACK &amp;{' '}
                    <span className="text-[#FF2A00]">MATCHING BUILDS</span>
                  </h2>
                </div>

                {/* 6 Career Track Switcher Pills */}
                <div className="flex flex-wrap gap-2">
                  {CAREER_DOMAINS.map((domain) => {
                    const isActive = activeDomainId === domain.id;
                    return (
                      <button
                        key={domain.id}
                        onClick={() => handleSelectDomain(domain.id)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[11px] sm:text-xs font-mono-code font-bold uppercase tracking-wider transition cursor-pointer ${
                          isActive
                            ? 'bg-[#FF2A00] text-white shadow-[0_8px_24px_rgba(255,42,0,0.3)]'
                            : isDark
                            ? 'bg-[#141414] text-white/75 hover:text-white border border-white/10 hover:border-white/30'
                            : 'bg-white text-[#111111]/75 hover:text-[#111111] border border-black/10 hover:border-black/30'
                        }`}
                      >
                        {renderDomainIcon(domain.id)}
                        <span>{domain.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Track Deep-Dive Card */}
              <div
                className={`border rounded-3xl p-5 sm:p-10 transition-colors ${cardSurface}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left: Domain Role Profile, Credentials & Stack */}
                  <div className="lg:col-span-5 space-y-6">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF2A00]/15 border border-[#FF2A00]/40 text-[#FF2A00] text-[11px] font-mono-code font-bold uppercase">
                        {renderDomainIcon(activeDomain.id)}
                        <span>ACTIVE TRACK // {activeDomain.shortLabel}</span>
                      </div>
                      <h3 className="mt-3 font-serif-display text-2xl sm:text-3xl font-black">
                        {activeDomain.roleTitle}
                      </h3>
                      <p className={`mt-3 text-xs sm:text-sm leading-relaxed ${textMuted}`}>
                        {activeDomain.summary}
                      </p>
                    </div>

                    {/* Verified Credentials */}
                    <div
                      className={`border rounded-2xl p-4 space-y-2.5 ${innerCardSurface}`}
                    >
                      <div
                        className={`text-[11px] font-mono-code uppercase tracking-wider ${textSubtle}`}
                      >
                        VERIFIED CREDENTIALS &amp; OPERATIONAL READINESS
                      </div>
                      {activeDomain.credentials.map((cred, idx) => (
                        <div
                          key={idx}
                          className={`flex items-start gap-2.5 text-xs ${
                            isDark ? 'text-white/85' : 'text-[#111111]/85'
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#FF2A00] shrink-0 mt-0.5" />
                          <span>{cred}</span>
                        </div>
                      ))}
                    </div>

                    {/* Core Stack Badges */}
                    <div>
                      <div
                        className={`text-[11px] font-mono-code uppercase tracking-wider mb-2.5 ${textSubtle}`}
                      >
                        CORE DOMAIN TOOLKIT
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activeDomain.stack.map((badge) => (
                          <span
                            key={badge}
                            className={`px-3 py-1 rounded-full border text-xs font-mono-code ${chipBg}`}
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: 3 Specialized Pillars + Top Matching Builds */}
                  <div className="lg:col-span-7 space-y-4">
                    <div
                      className={`text-[11px] font-mono-code uppercase tracking-wider ${textSubtle}`}
                    >
                      SPECIALIZED OPERATIONAL &amp; TECHNICAL PILLARS
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      {activeDomain.pillars.map((pillar, idx) => (
                        <div
                          key={pillar.title}
                          className={`border hover:border-[#FF2A00]/50 rounded-2xl p-4 sm:p-5 transition ${innerCardSurface}`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-mono-code text-[#FF2A00] font-bold">
                              PILLAR 0{idx + 1}
                            </span>
                            <span
                              className={`text-[10px] font-mono-code uppercase tracking-widest ${textSubtle}`}
                            >
                              {activeDomain.shortLabel}
                            </span>
                          </div>
                          <h4 className="mt-1 font-serif-display text-lg sm:text-xl font-bold">
                            {pillar.title}
                          </h4>
                          <p
                            className={`mt-2 text-xs sm:text-sm leading-relaxed ${textMuted}`}
                          >
                            {pillar.detail}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Top Matching Builds Jump Pills */}
                    <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-mono-code">
                      <span className={textSubtle}>TOP MATCHING BUILDS:</span>
                      {highlightedProjectIds.map((pid) => {
                        const pObj = PROJECTS.find((p) => p.id === pid);
                        if (!pObj) return null;
                        return (
                          <button
                            key={pid}
                            onClick={() => {
                              setSelectedProjectId(pid);
                              document
                                .getElementById('projects')
                                ?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="px-3 py-1.5 rounded-full bg-[#FF2A00]/15 hover:bg-[#FF2A00] text-[#FF2A00] hover:text-white border border-[#FF2A00]/40 font-bold transition cursor-pointer"
                          >
                            {pObj.name} ↗
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===================================================================
              01 // ENGINEERING PROFILE ("ROOT-CAUSE CLARITY")
             =================================================================== */}
          <section
            id="about"
            className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24 scroll-mt-24"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 items-start">
              <div className="lg:col-span-6">
                <span className="text-xs font-mono-code uppercase tracking-[0.25em] text-[#FF2A00] block mb-4">
                  01 // ENGINEERING PROFILE
                </span>
                <h2 className="font-serif-display text-3xl sm:text-5xl font-black uppercase leading-[1.08] tracking-tight">
                  BUILT FOR UPTIME,{' '}
                  <span className="text-[#FF2A00]">ROOT-CAUSE CLARITY</span> &amp;
                  REAL-TIME PRECISION.
                </h2>
                <p className={`mt-6 text-sm sm:text-base leading-relaxed ${textMuted}`}>
                  MCA (2026) &amp; BCA (2024) alumnus from Graphic Era Hill University,
                  Dehradun, originally from Chamba, Himachal Pradesh—open to relocation
                  to Noida/Delhi NCR, remote roles, and 24×7 rotational shifts. Skilled
                  in CCNA networking fundamentals, TCP/IP, DNS/DHCP, ServiceNow, Active
                  Directory, and ITIL incident management, backed by a Verzeo Java/Spring
                  Boot backend internship, Unreal Engine 5 development, 4.5+ years as a
                  freelance 3D artist, and 260+ LeetCode problems solved.
                </p>

                {/* Operational & ITSM Skill Badges */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    'CCNA Certified',
                    'TCP/IP & DNS/DHCP',
                    'ServiceNow & ITIL',
                    'Active Directory',
                    'Java / Spring Boot (Verzeo)',
                    'Unreal Engine 5',
                    '4.5+ Yrs 3D Artist',
                    'Noida / NCR / 24×7 Shifts'
                  ].map((tag) => (
                    <span
                      key={tag}
                      className={`px-3 py-1 rounded-full border text-xs font-mono-code ${chipBg}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* 4 Key Metrics Grid */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href="https://leetcode.com/u/Sumit_Raghuvanshi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`border hover:border-[#FF2A00] rounded-2xl p-6 transition group ${cardSurface}`}
                >
                  <div
                    className={`flex items-center justify-between text-xs font-mono-code ${textSubtle}`}
                  >
                    <span>LEETCODE</span>
                    <ArrowUpRight className="w-4 h-4 text-[#FF2A00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <div className="mt-3 font-serif-display text-4xl sm:text-5xl font-black">
                    260<span className="text-[#FF2A00]">+</span>
                  </div>
                  <p className={`mt-2 text-xs ${textMuted}`}>
                    Problems Solved • LC 75 &amp; Top SQL 50 Badges
                  </p>
                </a>

                <div className={`border rounded-2xl p-6 ${cardSurface}`}>
                  <div className={`text-xs font-mono-code ${textSubtle}`}>
                    3D &amp; UE5 EXP
                  </div>
                  <div className="mt-3 font-serif-display text-4xl sm:text-5xl font-black">
                    4.5<span className="text-[#FF2A00]">Y</span>
                  </div>
                  <p className={`mt-2 text-xs ${textMuted}`}>
                    Freelance 3D Artist &amp; Unreal Engine 5 Developer
                  </p>
                </div>

                <div className={`border rounded-2xl p-6 ${cardSurface}`}>
                  <div className={`text-xs font-mono-code ${textSubtle}`}>
                    EDUCATION
                  </div>
                  <div className="mt-3 font-serif-display text-3xl sm:text-4xl font-black">
                    MCA <span className="text-[#FF2A00]">&apos;26</span>
                  </div>
                  <p className={`mt-2 text-xs ${textMuted}`}>
                    &amp; BCA &apos;24 • Graphic Era Hill University, Dehradun
                  </p>
                </div>

                <div className={`border rounded-2xl p-6 ${cardSurface}`}>
                  <div className={`text-xs font-mono-code ${textSubtle}`}>
                    NOC &amp; ITSM READINESS
                  </div>
                  <div className="mt-3 font-serif-display text-4xl sm:text-5xl font-black">
                    24<span className="text-[#FF2A00]">/7</span>
                  </div>
                  <p className={`mt-2 text-xs ${textMuted}`}>
                    ServiceNow, Active Directory, ITIL &amp; P1/P2 Triage
                  </p>
                </div>
              </div>
            </div>

            {/* 5 Custom Technical Domain Cards */}
            <div className="mt-14 sm:mt-16">
              <div className="flex items-center justify-between mb-6">
                <span
                  className={`text-xs font-mono-code uppercase tracking-[0.22em] ${textSubtle}`}
                >
                  FIVE CORE TECHNICAL DOMAINS // ARCHITECTURE SCHEMATICS
                </span>
                <span className="hidden sm:inline text-xs font-mono-code text-[#FF2A00]">
                  CLICK TO INSPECT ↓
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {DOMAIN_PILLARS.map((pillar, idx) => (
                  <button
                    key={pillar.id}
                    onClick={() => {
                      setOpenAccordion(idx);
                      document
                        .getElementById('matrix')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`text-left border hover:border-[#FF2A00] rounded-2xl p-3.5 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer group ${cardSurface}`}
                  >
                    <div className="h-32 w-full rounded-xl overflow-hidden border border-white/10 bg-[#0A0A0A]">
                      <DomainSchematic domainId={pillar.id} />
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-[10px] font-mono-code text-[#FF2A00] font-bold">
                        {pillar.num} // DOMAIN
                      </span>
                      <ArrowUpRight
                        className={`w-3.5 h-3.5 group-hover:text-[#FF2A00] transition ${textSubtle}`}
                      />
                    </div>
                    <h3 className="mt-1 font-serif-display text-base font-bold">
                      {pillar.title}
                    </h3>
                    <p className={`mt-1 text-[11px] line-clamp-1 ${textMuted}`}>
                      {pillar.subtitle}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* ===================================================================
              02 // TECHNICAL MATRIX & LIVE DIAGNOSTIC SIMULATOR
             =================================================================== */}
          <section
            id="matrix"
            className={`w-full py-16 sm:py-24 px-4 sm:px-8 lg:px-12 transition-colors scroll-mt-24 ${altSectionSurface}`}
          >
            <div className="max-w-[1600px] mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
                <div>
                  <span className="text-xs font-mono-code uppercase tracking-[0.25em] text-[#FF2A00] block mb-3">
                    02 // TECHNICAL MATRIX &amp; LIVE DIAGNOSTIC SIMULATOR
                  </span>
                  <h2 className="font-serif-display text-3xl sm:text-5xl font-black uppercase tracking-tight">
                    OPERATIONAL MATRIX &amp;{' '}
                    <span className="text-[#FF2A00]">DIAGNOSTIC PROBE</span>
                  </h2>
                </div>
                <p className={`text-xs sm:text-sm max-w-md ${textMuted}`}>
                  Inspect domain capabilities and run live diagnostic probes across
                  NOC Network Triage, Praman-RAG Citations, and SentinelLake Pipelines.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left 6 Cols: Expandable Technical Matrix Accordion */}
                <div className="lg:col-span-6 space-y-3">
                  {DOMAIN_PILLARS.map((item, idx) => {
                    const isOpen = openAccordion === idx;
                    return (
                      <div
                        key={item.id}
                        className={`border rounded-2xl p-4 sm:p-5 transition ${
                          isOpen
                            ? isDark
                              ? 'bg-[#141414] border-[#FF2A00]'
                              : 'bg-white border-[#FF2A00] shadow-md'
                            : cardSurface
                        }`}
                      >
                        <button
                          onClick={() => setOpenAccordion(isOpen ? -1 : idx)}
                          className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer"
                        >
                          <div className="flex items-baseline gap-3 sm:gap-4">
                            <span
                              className={`font-mono-code text-base sm:text-lg font-bold transition ${
                                isOpen
                                  ? 'text-[#FF2A00]'
                                  : isDark
                                  ? 'text-white/40'
                                  : 'text-black/40'
                              }`}
                            >
                              {item.num}
                            </span>
                            <div>
                              <h3 className="font-serif-display text-lg sm:text-xl font-bold group-hover:text-[#FF2A00] transition">
                                {item.title}
                              </h3>
                              <span className={`text-[11px] font-mono-code ${textSubtle}`}>
                                {item.subtitle}
                              </span>
                            </div>
                          </div>

                          <span
                            className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                              isOpen
                                ? 'bg-[#FF2A00] border-[#FF2A00] text-white rotate-45'
                                : isDark
                                ? 'border-white/20 text-white/70'
                                : 'border-black/20 text-black/70'
                            }`}
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </button>

                        {isOpen && (
                          <div className="mt-4 pt-3">
                            <p className={`text-xs sm:text-sm leading-relaxed ${textMuted}`}>
                              {item.summary}
                            </p>
                            <div className="mt-3.5 flex flex-wrap gap-1.5">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className={`px-2.5 py-1 rounded-full border text-[11px] font-mono-code ${chipBg}`}
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Right 6 Cols: Interactive Network / RAG / Pipeline Diagnostic Simulator */}
                <div
                  className={`lg:col-span-6 border rounded-3xl p-5 sm:p-7 transition-colors ${cardSurface}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-[#FF2A00]" />
                      <span className="text-xs font-mono-code font-bold uppercase tracking-wider">
                        LIVE DIAGNOSTIC SIMULATOR
                      </span>
                    </div>

                    {/* Simulator Mode Switcher */}
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { id: 'noc', label: 'NOC / BGP' },
                        { id: 'rag', label: 'Praman-RAG' },
                        { id: 'pipeline', label: 'SentinelLake' }
                      ].map((mode) => (
                        <button
                          key={mode.id}
                          onClick={() => setSimMode(mode.id)}
                          className={`px-3 py-1 rounded-full text-[11px] font-mono-code font-bold transition cursor-pointer ${
                            simMode === mode.id
                              ? 'bg-[#FF2A00] text-white'
                              : isDark
                              ? 'bg-white/8 text-white/70 hover:text-white'
                              : 'bg-black/6 text-[#111111]/75 hover:text-[#111111]'
                          }`}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Terminal Screen */}
                  <div className="rounded-2xl bg-[#080808] text-white border border-white/15 overflow-hidden shadow-inner">
                    <div className="px-4 py-3 bg-[#121212] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FF2A00]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        <span className="ml-1.5 text-[11px] font-mono-code text-white/65">
                          {simMode}-diagnostic.probe
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSimFaultInjected((prev) => !prev)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono-code transition cursor-pointer ${
                            simFaultInjected
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-amber-500/20 text-amber-300'
                          }`}
                        >
                          <AlertTriangle className="w-3 h-3" />
                          <span>
                            {simFaultInjected ? 'RCA Resolved' : 'Simulate Alert'}
                          </span>
                        </button>

                        <button
                          onClick={() => setSimTick((prev) => prev + 1)}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-[#FF2A00] hover:bg-[#e02400] text-white text-[11px] font-mono-code font-bold transition cursor-pointer"
                        >
                          <Play className="w-3 h-3" />
                          <span>Run Probe #{simTick + 1}</span>
                        </button>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 font-mono-code text-xs space-y-3 overflow-x-auto">
                      {simMode === 'noc' && (
                        <>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 ${
                                simFaultInjected
                                  ? 'text-amber-300'
                                  : 'text-emerald-400'
                              }`}
                            >
                              <Activity className="w-4 h-4 shrink-0" />
                              {simFaultInjected
                                ? 'P2 ALERT: BGP FLAP DETECTED -> FAILOVER ACTIVE'
                                : 'CORE-EDGE LINK [HEALTHY • SLA 99.98%]'}
                            </span>
                            <span className="text-white/60">
                              RTT: {11 + (simTick % 4)}ms
                            </span>
                          </div>
                          <div className="p-3 rounded-xl bg-white/5 text-white/85 space-y-1">
                            <div>
                              $ traceroute 10.240.12.1 --probe #{simTick + 1}
                            </div>
                            <div className="text-white/65">
                              [DNS/DHCP] Resolver 10.240.0.2 responded in 3.2ms (NOERROR)
                            </div>
                            <div className="text-[#FF2A00]">
                              [SERVICENOW] Ticket INC00{4190 + simTick} • ITIL RCA Logged
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-2 text-center">
                            <div className="p-2.5 rounded-lg bg-[#111] border border-white/10">
                              <div className="text-[10px] text-white/50">PACKET LOSS</div>
                              <div className="text-emerald-400 font-bold mt-0.5">
                                {simFaultInjected ? '0.04%' : '0.00%'}
                              </div>
                            </div>
                            <div className="p-2.5 rounded-lg bg-[#111] border border-white/10">
                              <div className="text-[10px] text-white/50">AD AUTH</div>
                              <div className="text-white font-bold mt-0.5">LDAP OK</div>
                            </div>
                            <div className="p-2.5 rounded-lg bg-[#111] border border-white/10">
                              <div className="text-[10px] text-white/50">SHIFT WATCH</div>
                              <div className="text-[#FF2A00] font-bold mt-0.5">24×7</div>
                            </div>
                          </div>
                        </>
                      )}

                      {simMode === 'rag' && (
                        <>
                          <div className="flex flex-wrap items-center justify-between gap-2 text-emerald-400">
                            <span className="inline-flex items-center gap-1.5">
                              <ShieldCheck className="w-4 h-4 shrink-0" />
                              PRAMAN-RAG CITATION VERIFIER [CLLMSP GUARD]
                            </span>
                            <span>
                              Score: {(97.6 + (simTick % 3) * 0.5).toFixed(1)}%
                            </span>
                          </div>
                          <div className="p-3 rounded-xl bg-white/5 text-white/85">
                            Query #{simTick + 1}: &quot;Verify BGP route-flap escalation SOP&quot;
                          </div>
                          <div className="grid grid-cols-3 gap-2 text-center">
                            <div className="p-2.5 rounded-lg bg-[#111] border border-white/10">
                              <div className="text-[10px] text-white/50">BM25 LEXICAL</div>
                              <div className="text-white font-bold mt-0.5">0.91</div>
                            </div>
                            <div className="p-2.5 rounded-lg bg-[#111] border border-white/10">
                              <div className="text-[10px] text-white/50">DENSE VECTOR</div>
                              <div className="text-[#FF2A00] font-bold mt-0.5">0.95</div>
                            </div>
                            <div className="p-2.5 rounded-lg bg-[#111] border border-white/10">
                              <div className="text-[10px] text-white/50">CITATIONS</div>
                              <div className="text-emerald-400 font-bold mt-0.5">
                                [DOC-1, DOC-4]
                              </div>
                            </div>
                          </div>
                        </>
                      )}

                      {simMode === 'pipeline' && (
                        <>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={
                                simFaultInjected
                                  ? 'text-amber-300'
                                  : 'text-emerald-400'
                              }
                            >
                              <Server className="w-4 h-4 inline mr-1.5" />
                              Airflow DAG: sentinellake_etl [
                              {simFaultInjected ? 'SELF-HEALING RETRY' : 'HEALTHY'}]
                            </span>
                            <span className="text-white/60">
                              {1520 + simTick * 85} IOCs/sec
                            </span>
                          </div>
                          <div className="p-3 rounded-xl bg-white/5 text-white/80 space-y-1">
                            <div>
                              [KAFKA] Topic `threat-feeds` offset #{4910 + simTick * 14}
                            </div>
                            <div>
                              [PYSPARK] Schema check &amp; deduplication passed (99.97%)
                            </div>
                            <div className="text-[#FF2A00]">
                              [AWS S3 + POSTGRES] Parquet Lakehouse synced
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===================================================================
              03 // FEATURED SYSTEMS & BUILDS
             =================================================================== */}
          <section
            id="projects"
            className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24 scroll-mt-24"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div>
                <span className="text-xs font-mono-code uppercase tracking-[0.25em] text-[#FF2A00] block mb-3">
                  03 // FEATURED SYSTEMS &amp; BUILDS • {activeDomain.shortLabel}
                </span>
                <h2 className="font-serif-display text-3xl sm:text-5xl font-black uppercase tracking-tight">
                  PRODUCTION BUILDS &amp;{' '}
                  <span className="text-[#FF2A00]">REPOSITORIES</span>
                </h2>
              </div>
              <a
                href="https://github.com/sumit-raghuvanshi"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-mono-code uppercase tracking-wider transition self-start md:self-auto ${
                  isDark
                    ? 'bg-white/10 hover:bg-white/15 border-white/10 text-white'
                    : 'bg-white hover:bg-black/5 border-black/12 text-[#111111]'
                }`}
              >
                <span>github.com/sumit-raghuvanshi</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#FF2A00]" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Reordered Project Selector List */}
              <div className="lg:col-span-5 space-y-3">
                {orderedProjects.map((proj) => {
                  const isSelected = activeProject.id === proj.id;
                  const isTrackMatch =
                    activeDomainId !== 'ALL' &&
                    highlightedProjectIds.includes(proj.id);

                  return (
                    <button
                      key={proj.id}
                      onClick={() => setSelectedProjectId(proj.id)}
                      className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition cursor-pointer ${
                        isSelected
                          ? isDark
                            ? 'bg-[#151515] border-[#FF2A00] shadow-[0_10px_30px_rgba(255,42,0,0.12)]'
                            : 'bg-white border-[#FF2A00] shadow-[0_12px_30px_rgba(255,42,0,0.12)]'
                          : isDark
                          ? 'bg-[#0E0E0E] border-white/10 hover:border-white/25'
                          : 'bg-white/75 border-black/10 hover:border-black/25'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono-code">
                        <span
                          className={
                            isSelected ? 'text-[#FF2A00] font-bold' : textSubtle
                          }
                        >
                          {proj.num} // {proj.category}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {isTrackMatch && (
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#FF2A00]/15 text-[#FF2A00]">
                              MATCH
                            </span>
                          )}
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              proj.status === 'ACTIVE DEV'
                                ? 'bg-amber-500/20 text-amber-600 dark:text-amber-300'
                                : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                            }`}
                          >
                            {proj.status}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <h3 className="font-serif-display text-lg sm:text-2xl font-bold">
                          {proj.name}
                        </h3>
                        <ArrowUpRight
                          className={`w-5 h-5 shrink-0 transition ${
                            isSelected ? 'text-[#FF2A00]' : textSubtle
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Selected Build Details & GitHub Link */}
              <div
                className={`lg:col-span-7 border rounded-3xl p-5 sm:p-8 transition-colors ${cardSurface}`}
              >
                <div
                  className={`flex flex-wrap items-center justify-between gap-4 pb-5 border-b ${borderDivider}`}
                >
                  <div>
                    <span className="text-[11px] font-mono-code text-[#FF2A00] uppercase tracking-wider">
                      {activeProject.category}
                    </span>
                    <h3 className="font-serif-display text-2xl sm:text-3xl font-black mt-1">
                      {activeProject.name}
                    </h3>
                  </div>

                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF2A00] hover:bg-[#e02400] text-white text-xs font-bold uppercase tracking-wider transition"
                  >
                    <span>Open on GitHub</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <p className={`mt-5 text-sm sm:text-base leading-relaxed ${textMuted}`}>
                  {activeProject.description}
                </p>

                <div className="mt-6">
                  <div
                    className={`text-[10px] font-mono-code uppercase tracking-wider mb-2.5 ${textSubtle}`}
                  >
                    ARCHITECTURE &amp; TECHNOLOGIES
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`px-3 py-1.5 rounded-full border text-xs font-mono-code ${chipBg}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Quick Direct Links to All 5 Featured Builds */}
                <div className="mt-8 pt-6 border-t border-dashed border-white/10">
                  <div
                    className={`text-[10px] font-mono-code uppercase tracking-wider mb-3 ${textSubtle}`}
                  >
                    ALL FEATURED REPOSITORIES &amp; PROFILES
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-mono-code">
                    <a
                      href="https://github.com/sumit-raghuvanshi/praman-rag"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-3 py-1.5 rounded-xl border hover:border-[#FF2A00] transition inline-flex items-center gap-1.5 ${innerCardSurface}`}
                    >
                      <span>Praman-RAG</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#FF2A00]" />
                    </a>
                    <a
                      href="https://github.com/sumit-raghuvanshi/SentinelLake"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-3 py-1.5 rounded-xl border hover:border-[#FF2A00] transition inline-flex items-center gap-1.5 ${innerCardSurface}`}
                    >
                      <span>SentinelLake</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#FF2A00]" />
                    </a>
                    <a
                      href="https://github.com/sumit-raghuvanshi/sangeet-OnWorking"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-3 py-1.5 rounded-xl border hover:border-[#FF2A00] transition inline-flex items-center gap-1.5 ${innerCardSurface}`}
                    >
                      <span>Sangeet</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#FF2A00]" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/sumit-raghuvanshi-75a3253a7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-3 py-1.5 rounded-xl border hover:border-[#FF2A00] transition inline-flex items-center gap-1.5 ${innerCardSurface}`}
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#FF2A00]" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* =====================================================================
          KINETIC MARQUEE, CTA & FOOTER
         ===================================================================== */}
      <footer className={`w-full pt-8 sm:pt-10 transition-colors ${pageSurface}`}>
        {/* Dual-Row Kinetic Ticker */}
        <div
          className={`marquee-container w-full py-5 space-y-2.5 overflow-hidden select-none ${altSectionSurface}`}
        >
          <div
            className={`animate-marquee-left items-center gap-6 text-xs sm:text-sm font-mono-code uppercase tracking-[0.2em] ${
              isDark ? 'text-white/80' : 'text-[#111111]/85'
            }`}
          >
            <span>PRAMAN-RAG HYBRID AI</span>
            <span className="w-2 h-2 rounded-full bg-[#FF2A00]" />
            <span>SENTINELLAKE THREAT PIPELINE</span>
            <span className="w-2 h-2 rounded-full bg-[#FF2A00]" />
            <span>UNREAL ENGINE 5 &amp; 3D (4.5+ YRS)</span>
            <span className="w-2 h-2 rounded-full bg-[#FF2A00]" />
            <span>SANGEET LIVE SYNC</span>
            <span className="w-2 h-2 rounded-full bg-[#FF2A00]" />
            <span>260+ LEETCODE SOLVED</span>
            <span className="w-2 h-2 rounded-full bg-[#FF2A00]" />
            {/* Duplicate seamless track */}
            <span>PRAMAN-RAG HYBRID AI</span>
            <span className="w-2 h-2 rounded-full bg-[#FF2A00]" />
            <span>SENTINELLAKE THREAT PIPELINE</span>
            <span className="w-2 h-2 rounded-full bg-[#FF2A00]" />
            <span>UNREAL ENGINE 5 &amp; 3D (4.5+ YRS)</span>
            <span className="w-2 h-2 rounded-full bg-[#FF2A00]" />
            <span>SANGEET LIVE SYNC</span>
            <span className="w-2 h-2 rounded-full bg-[#FF2A00]" />
            <span>260+ LEETCODE SOLVED</span>
            <span className="w-2 h-2 rounded-full bg-[#FF2A00]" />
          </div>

          <div
            className={`animate-marquee-right items-center gap-6 text-xs sm:text-sm font-mono-code uppercase tracking-[0.2em] ${
              isDark ? 'text-white/45' : 'text-[#111111]/50'
            }`}
          >
            <span>CHAMBA, HIMACHAL PRADESH • OPEN TO NOIDA/NCR &amp; 24×7 SHIFTS</span>
            <span className="w-2 h-2 rounded-full bg-[#FF2A00]" />
            <span>TCP/IP • DNS/DHCP • SERVICENOW • ACTIVE DIRECTORY • ITIL</span>
            <span className="w-2 h-2 rounded-full bg-[#FF2A00]" />
            <span>JAVA • SPRING BOOT • FASTAPI • POSTGRESQL</span>
            <span className="w-2 h-2 rounded-full bg-[#FF2A00]" />
            <span>KAVI &amp; CODE // 5 ORIGINAL POEMS</span>
            <span className="w-2 h-2 rounded-full bg-[#FF2A00]" />
            {/* Duplicate seamless track */}
            <span>CHAMBA, HIMACHAL PRADESH • OPEN TO NOIDA/NCR &amp; 24×7 SHIFTS</span>
            <span className="w-2 h-2 rounded-full bg-[#FF2A00]" />
            <span>TCP/IP • DNS/DHCP • SERVICENOW • ACTIVE DIRECTORY • ITIL</span>
            <span className="w-2 h-2 rounded-full bg-[#FF2A00]" />
            <span>JAVA • SPRING BOOT • FASTAPI • POSTGRESQL</span>
            <span className="w-2 h-2 rounded-full bg-[#FF2A00]" />
            <span>KAVI &amp; CODE // 5 ORIGINAL POEMS</span>
            <span className="w-2 h-2 rounded-full bg-[#FF2A00]" />
          </div>
        </div>

        {/* Collaboration Call-To-Action */}
        <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-14 sm:pt-16 pb-8 sm:pb-10 text-center">
          <h2 className="font-serif-display text-2xl sm:text-5xl font-black uppercase tracking-tight leading-tight">
            LET&apos;S BUILD RESILIENT SYSTEMS TOGETHER
          </h2>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <button
              onClick={openHireModalWithCurrentTrack}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF2A00] hover:bg-[#e02400] text-white text-xs font-mono-code font-bold uppercase tracking-wider transition cursor-pointer"
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>HIRE SUMIT RAGHUVANSHI</span>
            </button>
            <a
              href="https://github.com/sumit-raghuvanshi"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-xs font-mono-code uppercase tracking-wider transition ${
                isDark
                  ? 'bg-white/5 hover:bg-white/10 border-white/15 text-white'
                  : 'bg-white hover:bg-black/5 border-black/15 text-[#111111]'
              }`}
            >
              <span>GITHUB</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#FF2A00]" />
            </a>
            <a
              href="https://www.linkedin.com/in/sumit-raghuvanshi-75a3253a7"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-xs font-mono-code uppercase tracking-wider transition ${
                isDark
                  ? 'bg-white/5 hover:bg-white/10 border-white/15 text-white'
                  : 'bg-white hover:bg-black/5 border-black/15 text-[#111111]'
              }`}
            >
              <span>LINKEDIN</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#FF2A00]" />
            </a>
            <a
              href="https://leetcode.com/u/Sumit_Raghuvanshi/"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-xs font-mono-code uppercase tracking-wider transition ${
                isDark
                  ? 'bg-white/5 hover:bg-white/10 border-white/15 text-white'
                  : 'bg-white hover:bg-black/5 border-black/15 text-[#111111]'
              }`}
            >
              <span>LEETCODE</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#FF2A00]" />
            </a>
            <button
              onClick={() => navigateToPage('poetry')}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-mono-code font-bold uppercase tracking-wider transition cursor-pointer ${
                isDark
                  ? 'bg-white text-[#080808] hover:bg-white/90'
                  : 'bg-[#111111] text-white hover:bg-black/85'
              }`}
            >
              <Feather className="w-3.5 h-3.5 text-[#FF2A00]" />
              <span>KAVI &amp; CODE (5 POEMS)</span>
            </button>
          </div>
        </div>

        {/* Unclipped Full-Width "SUMIT RAGHUVANSHI" Wordmark */}
        <div className="w-full py-6 sm:py-10 px-3 sm:px-8 text-center select-none overflow-hidden">
          <div
            style={{ fontSize: 'clamp(1.22rem, 5.9vw, 6.8rem)' }}
            className="font-serif-display font-black uppercase tracking-[-0.02em] leading-[1.15]"
          >
            <WhipText
              word="SUMIT RAGHUVANSHI"
              replaySeed={replaySeed}
              secondWordClass="text-[#FF2A00]"
            />
          </div>
        </div>

        {/* Full-Bleed Crimson Bottom Bar */}
        <div className="w-full bg-[#FF2A00] py-8 px-4 sm:px-8 lg:px-12 pb-20 md:pb-8">
          <div className="max-w-[1600px] mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <a
                  href="https://github.com/sumit-raghuvanshi/praman-rag"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-full bg-black/25 hover:bg-black/40 transition font-medium"
                >
                  Praman-RAG
                </a>
                <a
                  href="https://github.com/sumit-raghuvanshi/SentinelLake"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-full bg-black/25 hover:bg-black/40 transition font-medium"
                >
                  SentinelLake
                </a>
                <a
                  href="https://github.com/sumit-raghuvanshi/sangeet-OnWorking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-full bg-black/25 hover:bg-black/40 transition font-medium"
                >
                  Sangeet
                </a>
                <a
                  href="https://leetcode.com/u/Sumit_Raghuvanshi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-full bg-black/25 hover:bg-black/40 transition font-medium"
                >
                  LeetCode
                </a>
                <a
                  href="https://www.linkedin.com/in/sumit-raghuvanshi-75a3253a7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-full bg-black/25 hover:bg-black/40 transition font-medium"
                >
                  LinkedIn
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 font-semibold">
                <button
                  onClick={() => navigateToPage('portfolio')}
                  className="hover:underline cursor-pointer"
                >
                  Home
                </button>
                <a
                  href="#tracks"
                  onClick={() => setActivePage('portfolio')}
                  className="hover:underline"
                >
                  Tracks
                </a>
                <a
                  href="#about"
                  onClick={() => setActivePage('portfolio')}
                  className="hover:underline"
                >
                  Profile
                </a>
                <a
                  href="#matrix"
                  onClick={() => setActivePage('portfolio')}
                  className="hover:underline"
                >
                  Matrix &amp; Sim
                </a>
                <a
                  href="#projects"
                  onClick={() => setActivePage('portfolio')}
                  className="hover:underline"
                >
                  Builds
                </a>
                <button
                  onClick={() => navigateToPage('poetry')}
                  className="hover:underline cursor-pointer"
                >
                  Poetry Page
                </button>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/25 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/95 gap-2 text-center sm:text-left">
              <span>
                Chamba, Himachal Pradesh • 36sraghuvasnhi@gmail.com •
                https://sumit-raghuvanshi.github.io/
              </span>
              <span>© 2026 SUMIT RAGHUVANSHI. All Rights Reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}