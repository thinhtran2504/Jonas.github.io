import React from "react";
import { motion } from "framer-motion";
import moliLogo from "../assets/images/moli.jpg";
import gaiaLogo from "../assets/images/logagai.png";
import bluestackLogo from "../assets/images/BlueStacks.png";
import makeupImg from "../assets/images/makeup.webp";
import avtImg from "../assets/images/AVT.webp";
import pokiImg from "../assets/images/POK.webp";
import docMakeup from "../assets/images/DocMakeUp.png";
import docAvt from "../assets/images/Docavt.png";
import docPok from "../assets/images/Docpok.png";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};
const greeting = {
  username: "Jonas Tran",
  title: "Jonas Tran – Senior Game Designer | Product Owner",
  subTitle:
    "Producing mobile games from first concept to launch and live ops 🚀",
  highlight: "Contributed to Makeup Artist, which reached more than 20 million installs.",
  resumeLink:
    "https://drive.google.com/file/d/1uqNIm8hXTiJxjh3NdmyaCFPm0ZjD95wN/view?usp=sharing",
};
const skills = [
  "Product Vision, Roadmap & Feature Prioritization",
  "End-to-End Game Production: Ideation, Prototyping, Launch & Live Ops",
  "Scope, Milestone & Risk Management",
  "Cross-functional Leadership: Design, Art, Engineering, Data & External Partners",
  "Player & Market Research across Multiple Genres",
  "Data-Driven Decisions: Playtests, A/B Testing, Retention, ARPU & LTV",
  "Game Design, Economy, Meta Systems & Monetization",
  "GDDs, Feature Specs & Production Documentation",
  "AI-Assisted Workflow: Prototyping, Documentation & Iteration",
];
const workExperiences = [
  {
    role: "SENIOR GAME DESIGNER",
    company: "D2M Studio",
    date: "Aug 2025 – Present",
    desc: "Contributing across the full game lifecycle, from idea development and prototyping to production, launch, and live operations.",
    bullets: [
      "Design and iterate on mobile puzzle gameplay: game logic, player flows, wireframes, and design documentation in Unity and Google Sheets.",
      "Create UI/UX designs and user flows in Figma, working closely with artists and developers.",
      "Set up player event tracking and Remote Config in Firebase, and review player data to improve the experience.",
      "Design events, content, and levels to improve retention and engagement.",
      "Research top-chart games and market trends to generate and evaluate new game concepts.",
      "Use AI tools (Claude) for rapid prototyping, documentation, and testing gameplay ideas.",
    ],
  },
  {
    role: "PRODUCT OWNER ACTING GAME DESIGN",
    company: "Gaia Game Studio",
    logo: gaiaLogo,
    date: "Jan 2023 – Apr 2025",
    desc: "Owned and executed end-to-end product roadmap leveraging player feedback and behavioral data. Led full game design process from concept to launch, tailored for US/EU mobile markets. Designed meta-game systems, live events, and monetization mechanics with continuous optimization.",
    bullets: [
      "Led complete game design cycle from ideation to global mobile launch targeting US/EU markets.",
      "Authored comprehensive Game Design Documents (GDDs), feature specs, economy design, and UX flows.",
      "Contributed to Makeup Artist (20M+ installs); product improvements helped increase key metrics by over 30%.",
    ],
  },
  {
    role: "LEAD OF GAME",
    company: "Moli Studio",
    logo: moliLogo,
    date: "Nov 2019 – Jan 2023",
    desc: "Developed and executed strategic plan for game segment, created sitemaps, user flows, wireframes, gameplay mechanics, and level designs. Managed project timelines and optimized product-market fit through analytics and market research.",
  },
  {
    role: "PRODUCT OPERATIONS MANAGER",
    company: "BlueStacks",
    logo: bluestackLogo,
    date: "Jul 2017 – Mar 2018",
    desc: "Analyzed market and user data to identify growth opportunities, collaborated with Vietnamese game publishers on user acquisition campaigns, and coordinated between local publishers and Indian dev teams to optimize app performance.",
  },
  {
    role: "PROJECT MANAGER",
    company: "MobGame PTE., LTD",
    date: "Mar 2016 – Mar 2017",
    desc: "Prepared product launch plans, timelines, and weekly and monthly KPI plans, and coordinated design, localization, content, QA, and customer service teams.",
    bullets: [
      "Tested games, documented bugs, and shared bug reports with publishing partners.",
      "Managed community collaborators and handled user inquiries through fan pages and ticketing systems.",
    ],
  },
];
const projects = [
  {
    name: "Block Slide: Color Challenge",
    link: "https://play.google.com/store/apps/details?id=com.fc.dm.block.slide.color.puzzle",
    img: "https://play-lh.googleusercontent.com/9u9Zj71ucH4qz3MrYng1sa5EMY4BD4IuyJsBA47i3La8PiRLpdQmGwNEgV9xxgJAbtDMfpaBt18gAOaiRbpqFw=w240-h480",
    desc: "Senior Game Designer at D2M Studio. Puzzle game where players slide colored blocks into doors of the same color, with hundreds of levels and new obstacles as difficulty rises.",
  },
  {
    name: "Makeover Artist: Makeup Games",
    link: "https://play.google.com/store/apps/details?id=com.makeup.artist.makeover.beauty.diy.stylist&hl=en",
    img: makeupImg,
    desc: "20M+ installs. Product improvements helped increase key metrics by over 30%.",
    doc: docMakeup,
  },
  {
    name: "Princess Dress Up Makeup Games",
    link: "https://play.google.com/store/apps/details?id=com.gaia.anime.magic.princess.avatar.doll.dressup.games&hl=en",
    img: avtImg,
    doc: docAvt,
  },
  {
    name: "Poki Evolution: Hidden planet",
    link: "https://apkpure.com/vn/poki-evolution-hidden-planet/com.moli.f2p.games.free.poke.merge.evolution.casual",
    img: pokiImg,
    doc: docPok,
  },
];

export default function Portfolio() {
  return (
    <motion.div
      className="portfolio-container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{
        maxWidth: 800,
        margin: "auto",
        padding: 24,
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#fdfdfd",
        borderRadius: 10,
        boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
      }}
    >
      {/* Header Section */}
      <motion.h1
        variants={itemVariants}
        custom={0}
        style={{
          borderBottom: "3px solid #007acc",
          paddingBottom: 10,
          fontSize: 28,
        }}
      >
        {greeting.title}
      </motion.h1>
      <motion.p
        variants={itemVariants}
        custom={1}
        style={{ fontSize: 18, marginTop: 10, color: "#555" }}
      >
        {greeting.subTitle}
      </motion.p>
      <motion.p
        variants={itemVariants}
        custom={1}
        style={{ fontSize: 16, fontWeight: "bold", color: "#333" }}
      >
        🏆 {greeting.highlight}
      </motion.p>
      {greeting.resumeLink && (
        <motion.a
          variants={itemVariants}
          custom={2}
          href={greeting.resumeLink}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            marginTop: 12,
            color: "#007acc",
            fontWeight: "bold",
            textDecoration: "none",
            border: "1px solid #007acc",
            padding: "6px 12px",
            borderRadius: 6,
          }}
        >
          📄 Download Resume
        </motion.a>
      )}
      {/* Skills Section */}
      <motion.h2
        variants={itemVariants}
        custom={3}
        style={{
          marginTop: 40,
          borderBottom: "2px solid #007acc",
          paddingBottom: 6,
        }}
      >
        Skills
      </motion.h2>
      <ul style={{ paddingLeft: 20 }}>
        {skills.map((skill, i) => (
          <motion.li
            key={skill}
            variants={itemVariants}
            custom={4 + i}
            style={{ marginBottom: 6 }}
          >
            ✅ {skill}
          </motion.li>
        ))}
      </ul>
      {/* Work Experience Section */}
      <motion.h2
        variants={itemVariants}
        custom={4 + skills.length}
        style={{
          marginTop: 40,
          borderBottom: "2px solid #007acc",
          paddingBottom: 6,
        }}
      >
        Work Experience
      </motion.h2>
      {workExperiences.map((job, i) => (
        <motion.div
          key={job.company + job.role}
          variants={itemVariants}
          custom={5 + skills.length + i}
          style={{
            marginBottom: 30,
            padding: 16,
            borderLeft: "4px solid #007acc",
            backgroundColor: "#ffffff",
            borderRadius: 8,
            boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", marginBottom: 6 }}>
            {job.logo && (
              <img
                src={job.logo}
                alt={`${job.company} logo`}
                style={{
                  width: 40,
                  height: 40,
                  objectFit: "contain",
                  marginRight: 12,
                  borderRadius: 4,
                  border: "1px solid #ddd",
                }}
              />
            )}
            <h3 style={{ marginBottom: 2, fontWeight: "600" }}>
              {job.role} -{" "}
              <span style={{ fontStyle: "italic", color: "#555" }}>{job.company}</span>
            </h3>
          </div>
          <p style={{ fontWeight: "bold", color: "#555", marginBottom: 6 }}>{job.date}</p>
          <p style={{ marginBottom: 8 }}>{job.desc}</p>
          {job.bullets && (
            <ul style={{ paddingLeft: 20 }}>
              {job.bullets.map((b, idx) => (
                <li key={idx}>🔹 {b}</li>
              ))}
            </ul>
          )}
        </motion.div>
      ))}
      {/* Projects Section */}
      <motion.h2
        variants={itemVariants}
        custom={6 + skills.length + workExperiences.length}
        style={{
          marginTop: 40,
          borderBottom: "2px solid #007acc",
          paddingBottom: 6,
          color: "#007acc",
        }}
      >
        🚀 Highlighted Projects
      </motion.h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {projects.map((project, i) => (
          <motion.div
            key={project.name}
            variants={itemVariants}
            custom={7 + skills.length + workExperiences.length + i}
            style={{
              display: "flex",
              flexDirection: "column",
              backgroundColor: "#fff",
              padding: 16,
              borderRadius: 10,
              boxShadow: "0 3px 12px rgba(0,0,0,0.08)",
              transition: "transform 0.3s, box-shadow 0.3s",
            }}
          >
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                textDecoration: "none",
                color: "#007acc",
                fontWeight: "bold",
                fontSize: 18,
                marginBottom: 10,
              }}
            >
              <img
                src={project.img}
                alt={project.name}
                style={{
                  width: 80,
                  height: 80,
                  objectFit: "cover",
                  borderRadius: 8,
                  border: "1px solid #ddd",
                  marginRight: 16,
                }}
              />
              {project.name}
            </a>
            {project.desc && <p style={{ margin: 0 }}>{project.desc}</p>}
            {project.doc && (
              <img
                src={project.doc}
                alt={`GDD for ${project.name}`}
                style={{
                  marginTop: 10,
                  maxWidth: "100%",
                  borderRadius: 8,
                  border: "1px solid #ccc",
                }}
              />
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
