
import "./styles/Accueil.css";
import styled, { keyframes } from "styled-components";
import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../pages/context";
import { Link } from "react-router-dom";

import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaEnvelope,
  FaExternalLinkAlt,
  FaArrowRight,
  FaArrowUp,
  FaDownload,
  FaCode,
  FaMobileAlt,
  FaDatabase,
  FaTools,
  FaTimes,
  FaMapMarkerAlt,
  FaBriefcase,
  FaLaptopCode,
  FaServer,
} from "react-icons/fa";

/* =========================================================
   ANIMATIONS
========================================================= */

const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(25px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
`;

/* =========================================================
   GLOBAL
========================================================= */

const Page = styled.main`
  width: 100%;
  min-height: 100vh;
  overflow: hidden;

  background: ${({ $isDark }) =>
    $isDark
      ? "radial-gradient(circle at 80% 0%, rgba(14,165,233,.13), transparent 30%), #050b14"
      : "radial-gradient(circle at 80% 0%, rgba(14,165,233,.10), transparent 30%), #f8fafc"};

  color: ${({ $isDark }) => ($isDark ? "#f8fafc" : "#0f172a")};
`;

const Container = styled.div`
  width: 100%;
  max-width: 1500px;
  padding: 0 clamp(1rem, 4vw, 3.5rem);
  margin: 0 auto;
`;

/* =========================================================
   HERO
========================================================= */

const Hero = styled.section`
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  padding: clamp(3rem, 7vw, 6rem) 0;

  @media (max-width: 850px) {
    min-height: auto;
  }
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: clamp(2rem, 5vw, 5rem);
  align-items: center;

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
    gap: 3rem;
    text-align: center;
  }
`;

const HeroContent = styled.div`
  animation: ${fadeUp} 0.8s ease-out;
`;

const Availability = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.55rem 1rem;
  border-radius: 999px;

  background: ${({ $isDark }) =>
    $isDark ? "rgba(34,197,94,.08)" : "#ecfdf5"};

  border: 1px solid
    ${({ $isDark }) =>
      $isDark ? "rgba(34,197,94,.18)" : "#bbf7d0"};

  color: ${({ $isDark }) =>
    $isDark ? "#86efac" : "#15803d"};

  font-size: 0.85rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
`;

const Dot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 0 4px rgba(34,197,94,.12);
`;

const HeroTitle = styled.h1`
  margin: 0;
  font-size: clamp(2.7rem, 6vw, 5.3rem);
  line-height: 1.05;
  letter-spacing: -0.055em;

  color: ${({ $isDark }) =>
    $isDark ? "#ffffff" : "#0f172a"};

  span {
    display: block;
    margin-top: 0.4rem;

    background: linear-gradient(
      90deg,
      #0284c7,
      #0ea5e9,
      #38bdf8
    );

    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const HeroSubtitle = styled.p`
  max-width: 700px;
  margin: 1.5rem 0;

  color: ${({ $isDark }) =>
    $isDark ? "#a7b4c5" : "#64748b"};

  font-size: 1.05rem;
  line-height: 1.9;

  @media (max-width: 850px) {
    margin-left: auto;
    margin-right: auto;
  }
`;

const HeroLocation = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.7rem;

  color: ${({ $isDark }) =>
    $isDark ? "#94a3b8" : "#64748b"};

  font-size: 0.9rem;

  @media (max-width: 850px) {
    justify-content: center;
  }
`;

const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;

  @media (max-width: 850px) {
    justify-content: center;
  }
`;

const PrimaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;

  padding: 0.95rem 1.3rem;
  border-radius: 12px;

  background: linear-gradient(135deg, #0284c7, #0ea5e9);
  color: white;
  text-decoration: none;
  font-weight: 800;

  box-shadow: 0 12px 30px rgba(14,165,233,.18);
  transition: 0.25s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 18px 35px rgba(14,165,233,.25);
  }
`;

const SecondaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;

  padding: 0.95rem 1.3rem;
  border-radius: 12px;

  background: ${({ $isDark }) =>
    $isDark ? "rgba(255,255,255,.06)" : "#ffffff"};

  border: 1px solid
    ${({ $isDark }) =>
      $isDark ? "rgba(255,255,255,.1)" : "#e2e8f0"};

  color: ${({ $isDark }) =>
    $isDark ? "#ffffff" : "#0f172a"};

  text-decoration: none;
  font-weight: 800;
  transition: 0.25s ease;

  &:hover {
    transform: translateY(-3px);
    border-color: #0ea5e9;
  }
`;

/* =========================================================
   AVATAR
========================================================= */

const AvatarArea = styled.div`
  display: flex;
  justify-content: center;

  animation:
    ${fadeUp} 0.9s ease-out,
    ${float} 5s ease-in-out infinite;

  @media (max-width: 850px) {
    order: -1;
  }
`;

const AvatarWrapper = styled.button`
  position: relative;
  width: min(370px, 75vw);
  aspect-ratio: 1;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  cursor: pointer;

  &:focus-visible {
    outline: 3px solid #0ea5e9;
    outline-offset: 5px;
  }

  &::before {
    content: "";
    position: absolute;
    inset: -12px;
    border-radius: 50%;
    border: 1px solid
      ${({ $isDark }) =>
        $isDark
          ? "rgba(56,189,248,.25)"
          : "rgba(2,132,199,.2)"};
  }

  &::after {
    content: "";
    position: absolute;
    inset: -28px;
    border-radius: 50%;
    border: 1px dashed
      ${({ $isDark }) =>
        $isDark
          ? "rgba(56,189,248,.12)"
          : "rgba(2,132,199,.12)"};
  }
`;

const Avatar = styled.img`
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center;
  border-radius: 50%;

  border: 7px solid
    ${({ $isDark }) =>
      $isDark ? "#0b1625" : "#ffffff"};

  box-shadow: 0 25px 70px
    ${({ $isDark }) =>
      $isDark
        ? "rgba(0,0,0,.5)"
        : "rgba(15,23,42,.15)"};
`;

/* =========================================================
   STATS
========================================================= */

const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 2.5rem;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Stat = styled.div`
  padding: 1.2rem 0.8rem;
  border-radius: 14px;

  background: ${({ $isDark }) =>
    $isDark ? "rgba(255,255,255,.035)" : "#ffffff"};

  border: 1px solid
    ${({ $isDark }) =>
      $isDark ? "rgba(255,255,255,.07)" : "#e2e8f0"};

  text-align: center;
`;

const StatNumber = styled.strong`
  display: block;
  color: ${({ $isDark }) =>
    $isDark ? "#38bdf8" : "#0284c7"};
  font-size: 1.35rem;
`;

const StatText = styled.span`
  color: ${({ $isDark }) =>
    $isDark ? "#94a3b8" : "#64748b"};
  font-size: 0.8rem;
`;

/* =========================================================
   SECTIONS
========================================================= */

const Section = styled.section`
  padding: clamp(3.5rem, 6vw, 5.5rem) 0;

  border-top: 1px solid
    ${({ $isDark }) =>
      $isDark
        ? "rgba(255,255,255,.05)"
        : "rgba(15,23,42,.06)"};
`;

const SectionHeader = styled.div`
  max-width: 760px;
  margin: 0 auto 3rem;
  text-align: center;
`;

const SectionLabel = styled.div`
  margin-bottom: 0.7rem;

  color: ${({ $isDark }) =>
    $isDark ? "#38bdf8" : "#0284c7"};

  font-size: 0.8rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.13em;
`;

const SectionTitle = styled.h2`
  margin: 0 0 0.8rem;
  font-size: clamp(2rem, 4vw, 3rem);
  letter-spacing: -0.04em;

  color: ${({ $isDark }) =>
    $isDark ? "#ffffff" : "#0f172a"};
`;

const SectionText = styled.p`
  margin: 0;

  color: ${({ $isDark }) =>
    $isDark ? "#94a3b8" : "#64748b"};

  line-height: 1.8;
`;

/* =========================================================
   ABOUT
========================================================= */

const AboutCard = styled.div`
  max-width: 1050px;
  margin: 0 auto;
  padding: clamp(1.5rem, 4vw, 3rem);
  border-radius: 22px;

  background: ${({ $isDark }) =>
    $isDark ? "rgba(255,255,255,.035)" : "#ffffff"};

  border: 1px solid
    ${({ $isDark }) =>
      $isDark ? "rgba(255,255,255,.07)" : "#e2e8f0"};

  box-shadow: ${({ $isDark }) =>
    $isDark
      ? "none"
      : "0 20px 50px rgba(15,23,42,.06)"};
`;

const AboutText = styled.p`
  margin: 0;

  color: ${({ $isDark }) =>
    $isDark ? "#cbd5e1" : "#475569"};

  font-size: 1.02rem;
  line-height: 1.95;
`;

/* =========================================================
   PROJECTS
========================================================= */

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;

  @media (max-width: 750px) {
    grid-template-columns: 1fr;
  }
`;

const ProjectCard = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: clamp(1.3rem, 3vw, 2rem);
  border-radius: 22px;

  background: ${({ $isDark }) =>
    $isDark ? "#0c1929" : "#ffffff"};

  border: 1px solid
    ${({ $isDark }) =>
      $isDark ? "rgba(255,255,255,.07)" : "#e2e8f0"};

  box-shadow: ${({ $isDark }) =>
    $isDark
      ? "0 15px 40px rgba(0,0,0,.2)"
      : "0 15px 40px rgba(15,23,42,.05)"};

  transition: 0.3s ease;

  &:hover {
    transform: translateY(-6px);
    border-color: rgba(14,165,233,.45);
    box-shadow: 0 20px 45px rgba(14,165,233,.09);
  }
`;

const ProjectTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const ProjectNumber = styled.span`
  color: ${({ $isDark }) =>
    $isDark ? "#38bdf8" : "#0284c7"};
  font-size: 0.8rem;
  font-weight: 900;
  letter-spacing: 0.1em;
`;

const ProjectStatus = styled.span`
  padding: 0.4rem 0.7rem;
  border-radius: 999px;
  background: ${({ $isDark }) =>
    $isDark ? "rgba(34,197,94,.1)" : "#ecfdf5"};
  color: ${({ $isDark }) =>
    $isDark ? "#86efac" : "#15803d"};
  font-size: 0.7rem;
  font-weight: 800;
`;

const ProjectTitle = styled.h3`
  margin: 0 0 0.8rem;
  color: ${({ $isDark }) =>
    $isDark ? "#ffffff" : "#0f172a"};
  font-size: 1.35rem;
`;

const ProjectDescription = styled.p`
  margin: 0 0 1.4rem;
  color: ${({ $isDark }) =>
    $isDark ? "#94a3b8" : "#64748b"};
  line-height: 1.8;
  font-size: 0.93rem;
`;

const TechTitle = styled.div`
  margin-bottom: 0.75rem;
  color: ${({ $isDark }) =>
    $isDark ? "#cbd5e1" : "#334155"};
  font-size: 0.8rem;
  font-weight: 800;
`;

const TechList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-bottom: 1.5rem;
`;

const TechBadge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 0.45rem 0.75rem;
  border-radius: 8px;

  background: ${({ $isDark }) =>
    $isDark ? "rgba(14,165,233,.11)" : "#e0f2fe"};

  border: 1px solid
    ${({ $isDark }) =>
      $isDark ? "rgba(56,189,248,.13)" : "#bae6fd"};

  color: ${({ $isDark }) =>
    $isDark ? "#7dd3fc" : "#0369a1"};

  font-size: 0.76rem;
  font-weight: 700;
`;

const ProjectLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin-top: auto;
`;

const ProjectLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.7rem 0.9rem;
  border-radius: 9px;

  text-decoration: none;

  background: ${({ $isDark }) =>
    $isDark ? "rgba(255,255,255,.05)" : "#f1f5f9"};

  color: ${({ $isDark }) =>
    $isDark ? "#e2e8f0" : "#334155"};

  font-size: 0.82rem;
  font-weight: 700;
  transition: 0.2s ease;

  &:hover {
    color: #0284c7;
    transform: translateY(-2px);
  }
`;

/* =========================================================
   SKILLS
========================================================= */

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.3rem;

  @media (max-width: 750px) {
    grid-template-columns: 1fr;
  }
`;

const SkillCard = styled.div`
  padding: clamp(1.3rem, 3vw, 2rem);
  border-radius: 20px;

  background: ${({ $isDark }) =>
    $isDark ? "#0c1929" : "#ffffff"};

  border: 1px solid
    ${({ $isDark }) =>
      $isDark ? "rgba(255,255,255,.07)" : "#e2e8f0"};

  transition: 0.3s ease;

  &:hover {
    border-color: rgba(14,165,233,.35);
    transform: translateY(-3px);
  }
`;

const SkillHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-bottom: 1.3rem;

  color: ${({ $isDark }) =>
    $isDark ? "#38bdf8" : "#0284c7"};

  font-size: 1.05rem;
  font-weight: 900;

  svg {
    font-size: 1.25rem;
  }
`;

const SkillDescription = styled.p`
  margin: -0.6rem 0 1.2rem;
  color: ${({ $isDark }) =>
    $isDark ? "#64748b" : "#94a3b8"};
  font-size: 0.85rem;
`;

const SkillList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
`;

const SkillBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;

  padding: 0.65rem 0.85rem;
  border-radius: 10px;

  background: ${({ $isDark }) =>
    $isDark ? "rgba(255,255,255,.045)" : "#f1f5f9"};

  border: 1px solid
    ${({ $isDark }) =>
      $isDark ? "rgba(255,255,255,.08)" : "#e2e8f0"};

  color: ${({ $isDark }) =>
    $isDark ? "#cbd5e1" : "#334155"};

  font-size: 0.82rem;
  font-weight: 700;

  transition: 0.2s ease;

  &:hover {
    border-color: #38bdf8;
    color: ${({ $isDark }) =>
      $isDark ? "#7dd3fc" : "#0284c7"};
  }
`;

/* =========================================================
   CONTACT
========================================================= */

const ContactCTA = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2rem;
  align-items: center;

  padding: clamp(1.5rem, 4vw, 3rem);
  border-radius: 24px;

  background: linear-gradient(
    135deg,
    ${({ $isDark }) =>
      $isDark ? "#0b2034" : "#e0f2fe"},
    ${({ $isDark }) =>
      $isDark ? "#071522" : "#f8fafc"}
  );

  border: 1px solid
    ${({ $isDark }) =>
      $isDark ? "rgba(56,189,248,.15)" : "#bae6fd"};

  @media (max-width: 750px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const CTAButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;

  @media (max-width: 750px) {
    justify-content: center;
  }
`;

/* =========================================================
   SOCIAL
========================================================= */

const SocialBar = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: 2.5rem;
`;

const SocialButton = styled.a`
  width: 46px;
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;

  background: ${({ $isDark }) =>
    $isDark ? "rgba(255,255,255,.05)" : "#ffffff"};

  border: 1px solid
    ${({ $isDark }) =>
      $isDark ? "rgba(255,255,255,.08)" : "#e2e8f0"};

  color: ${({ $isDark }) =>
    $isDark ? "#cbd5e1" : "#334155"};

  font-size: 1.1rem;
  text-decoration: none;
  transition: 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    color: #0284c7;
    border-color: #38bdf8;
  }
`;

/* =========================================================
   MODAL PHOTO
========================================================= */

const Modal = styled.div`
  position: fixed;
  inset: 0;
  z-index: 5000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(0,0,0,.88);
  backdrop-filter: blur(8px);
`;

const ModalImage = styled.img`
  max-width: min(850px, 94vw);
  max-height: 85vh;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 18px;
  box-shadow: 0 30px 100px rgba(0,0,0,.6);
`;

const CloseButton = styled.button`
  position: fixed;
  top: 20px;
  right: 20px;
  width: 46px;
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  background: rgba(255,255,255,.12);
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  transition: 0.2s ease;

  &:hover {
    background: rgba(255,255,255,.22);
    transform: rotate(90deg);
  }
`;

/* =========================================================
   SCROLL TOP
========================================================= */

const ScrollTop = styled.button`
  position: fixed;
  right: 25px;
  bottom: 25px;
  width: 46px;
  height: 46px;
  display: ${({ $visible }) => ($visible ? "flex" : "none")};
  align-items: center;
  justify-content: center;
  z-index: 1000;
  border: none;
  border-radius: 50%;
  background: #0284c7;
  color: white;
  cursor: pointer;
  box-shadow: 0 10px 30px rgba(2,132,199,.3);
  transition: 0.2s ease;

  &:hover {
    transform: translateY(-3px);
  }
`;

/* =========================================================
   COMPONENT
========================================================= */

function Accueil() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === "dark";

  const [showScrollTop, setShowScrollTop] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const avatarPath = "/dosso.jpeg";

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* =========================================================
     PROJECT DATA
  ========================================================= */

  const projets = [
    {
      number: "01",
      title: "Application météo",
      description:
        "Application web permettant de consulter les conditions météorologiques d'une ville grâce à une API. L'interface permet d'accéder rapidement aux informations météo.",
      technologies: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Mongoose",
        "Styled-components",
      ],
      github:
        "https://github.com/SouleymaneDosso/mon-projet-m-t-o-",
      demo:
        "https://meteo-five-sand.vercel.app/",
    },

    {
      number: "02",
      title: "Application de rencontre",
      description:
        "Application web de rencontre avec une interface utilisateur interactive et une architecture fullstack permettant de gérer les fonctionnalités de la plateforme.",
      technologies: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Mongoose",
        "Styled-components",
      ],
      github:
        "https://github.com/SouleymaneDosso/projet-openclassrooms-agence",
      demo:
        "https://rencontre-amoureuse.vercel.app/connexion",
    },

    {
      number: "03",
      title: "NUMA — E-commerce",
      description:
        "Plateforme e-commerce avec catalogue de produits, interface utilisateur moderne et architecture fullstack pour proposer une expérience d'achat en ligne.",
      technologies: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Mongoose",
        "Styled-components",
      ],
      github:
        "https://github.com/SouleymaneDosso/Ecommer-NUMA",
      demo:
        "https://www.numa.luxe/",
    },

    {
      number: "04",
      title: "Gestion d'entreprise",
      description:
        "Application de gestion d'entreprise conçue pour centraliser et organiser les informations et les opérations de gestion. Projet développé avec une interface React et une base de données relationnelle PostgreSQL.",
      technologies: [
        "React",
        "PostgreSQL",
        "SQL",
        "Prisma",
        "Tailwind CSS",
      ],
      github: "https://github.com/SouleymaneDosso/Gestion-d-entreprise",
      demo: null,
      status: "Nouveau projet",
    },
  ];

  /* =========================================================
     SKILLS DATA
  ========================================================= */

  const skills = [
    {
      icon: <FaLaptopCode />,
      title: "Frontend",
      description: "Création d'interfaces web modernes et responsives.",
      items: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "TypeScript",
        "React",
        "Tailwind CSS",
        "Styled-components",
      ],
    },

    {
      icon: <FaMobileAlt />,
      title: "Développement mobile",
      description: "Développement d'applications mobiles.",
      items: [
        "React Native",
      ],
    },

    {
      icon: <FaServer />,
      title: "Backend & API",
      description: "Développement de serveurs et d'API.",
      items: [
        "Node.js",
        "Express.js",
        "Laravel",
        "API REST",
      ],
    },

    {
      icon: <FaDatabase />,
      title: "Bases de données & ORM",
      description: "Gestion, structuration et manipulation des données.",
      items: [
        "SQL",
        "PostgreSQL",
        "MongoDB",
        "Mongoose",
        "Prisma",
      ],
    },

    {
      icon: <FaTools />,
      title: "Outils & environnement",
      description: "Outils utilisés dans mon processus de développement.",
      items: [
        "Git",
        "GitHub",
        "Postman",
        "VS Code",
        "Développement responsive",
      ],
    },

    {
      icon: <FaBriefcase />,
      title: "Compétences complémentaires",
      description: "Pratique du développement et réalisation de projets.",
      items: [
        "Architecture fullstack",
        "Intégration d'API",
        "Gestion de données",
        "Interfaces utilisateur",
      ],
    },
  ];

  return (
    <Page $isDark={isDark}>

      {/* =====================================================
          HERO
      ===================================================== */}

      <Hero>
        <Container>
          <HeroGrid>

            <HeroContent>

              <Availability $isDark={isDark}>
                <Dot />
                Disponible pour une opportunité
              </Availability>

              <HeroTitle $isDark={isDark}>
                Bonjour, je suis
                <span>Dosso Souleymane.</span>
              </HeroTitle>

              <HeroSubtitle $isDark={isDark}>
                Développeur web et mobile passionné, je conçois
                des applications modernes, responsives et orientées
                utilisateur. Je travaille avec React, React Native,
                TypeScript, Node.js, Express, Laravel et les bases
                de données PostgreSQL et MongoDB.
              </HeroSubtitle>

              <HeroLocation $isDark={isDark}>
                <FaMapMarkerAlt />
                Abidjan, Côte d’Ivoire
              </HeroLocation>

              <HeroActions>

                <PrimaryButton to="/#projets">
                  Découvrir mes projets
                  <FaArrowRight />
                </PrimaryButton>

                <SecondaryButton
                  href="/CV_Dosso_Souleymane_MAJ_2026.pdf"
                  target="_blank"
                  rel="noreferrer"
                  $isDark={isDark}
                >
                  <FaDownload />
                  Voir mon CV
                </SecondaryButton>

                <SecondaryButton
                  href="https://wa.me/225712150062"
                  target="_blank"
                  rel="noreferrer"
                  $isDark={isDark}
                >
                  <FaWhatsapp />
                  WhatsApp
                </SecondaryButton>

              </HeroActions>

              <Stats>

                <Stat $isDark={isDark}>
                  <StatNumber $isDark={isDark}>
                    Web
                  </StatNumber>
                  <StatText $isDark={isDark}>
                    Développement
                  </StatText>
                </Stat>

                <Stat $isDark={isDark}>
                  <StatNumber $isDark={isDark}>
                    Fullstack
                  </StatNumber>
                  <StatText $isDark={isDark}>
                    Développement
                  </StatText>
                </Stat>

                <Stat $isDark={isDark}>
                  <StatNumber $isDark={isDark}>
                    Mobile
                  </StatNumber>
                  <StatText $isDark={isDark}>
                    React Native
                  </StatText>
                </Stat>

              </Stats>

            </HeroContent>

            <AvatarArea>
              <AvatarWrapper
                type="button"
                $isDark={isDark}
                onClick={() => setModalOpen(true)}
                aria-label="Agrandir ma photo"
              >
                <Avatar
                  src={avatarPath}
                  alt="Dosso Souleymane"
                  loading="eager"
                  $isDark={isDark}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              </AvatarWrapper>
            </AvatarArea>

          </HeroGrid>
        </Container>
      </Hero>

      {/* =====================================================
          ABOUT
      ===================================================== */}

      <Section id="apropos" $isDark={isDark}>
        <Container>

          <SectionHeader>
            <SectionLabel $isDark={isDark}>
              À propos
            </SectionLabel>

            <SectionTitle $isDark={isDark}>
              Construire, apprendre et progresser.
            </SectionTitle>

            <SectionText $isDark={isDark}>
              De l'apprentissage à la réalisation de projets concrets,
              je développe continuellement mes compétences techniques.
            </SectionText>
          </SectionHeader>

          <AboutCard $isDark={isDark}>
            <AboutText $isDark={isDark}>
              Je suis <strong>Dosso Souleymane</strong>, développeur
              web et mobile passionné par la création d'interfaces
              modernes et d'applications utiles. Mon parcours repose
              sur l'apprentissage continu, la pratique et la réalisation
              de projets concrets.

              <br />
              <br />

              Je développe des applications avec React et React Native,
              et je travaille également sur la partie backend avec
              Node.js, Express et Laravel. J'utilise des technologies
              de gestion de données telles que MongoDB, PostgreSQL,
              SQL, Mongoose et Prisma.

              <br />
              <br />

              J'ai également renforcé mes compétences en TypeScript
              et Tailwind CSS. Mon objectif est de rejoindre une équipe
              dans laquelle je pourrai mettre mes compétences en
              pratique, contribuer à des projets ambitieux et continuer
              à évoluer professionnellement.
            </AboutText>
          </AboutCard>

        </Container>
      </Section>

      {/* =====================================================
          PROJECTS
      ===================================================== */}

      <Section id="projets" $isDark={isDark}>
        <Container>

          <SectionHeader>
            <SectionLabel $isDark={isDark}>
              Portfolio
            </SectionLabel>

            <SectionTitle $isDark={isDark}>
              Mes réalisations
            </SectionTitle>

            <SectionText $isDark={isDark}>
              Découvrez quelques applications réalisées pendant
              mon parcours, avec les technologies utilisées pour
              chaque projet.
            </SectionText>
          </SectionHeader>

          <ProjectsGrid>

            {projets.map((project) => (
              <ProjectCard
                key={project.number}
                $isDark={isDark}
              >

                <ProjectTop>
                  <ProjectNumber $isDark={isDark}>
                    PROJET {project.number}
                  </ProjectNumber>

                  {project.status && (
                    <ProjectStatus $isDark={isDark}>
                      {project.status}
                    </ProjectStatus>
                  )}
                </ProjectTop>

                <ProjectTitle $isDark={isDark}>
                  {project.title}
                </ProjectTitle>

                <ProjectDescription $isDark={isDark}>
                  {project.description}
                </ProjectDescription>

                <TechTitle $isDark={isDark}>
                  <FaCode /> Technologies utilisées
                </TechTitle>

                <TechList>
                  {project.technologies.map((tech) => (
                    <TechBadge
                      key={tech}
                      $isDark={isDark}
                    >
                      {tech}
                    </TechBadge>
                  ))}
                </TechList>

                {(project.github || project.demo) && (
                  <ProjectLinks>

                    {project.github && (
                      <ProjectLink
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        $isDark={isDark}
                      >
                        <FaGithub />
                        Code source
                      </ProjectLink>
                    )}

                    {project.demo && (
                      <ProjectLink
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        $isDark={isDark}
                      >
                        <FaExternalLinkAlt />
                        Démo
                      </ProjectLink>
                    )}

                  </ProjectLinks>
                )}

              </ProjectCard>
            ))}

          </ProjectsGrid>

        </Container>
      </Section>

      {/* =====================================================
          SKILLS
      ===================================================== */}

      <Section id="competences" $isDark={isDark}>
        <Container>

          <SectionHeader>
            <SectionLabel $isDark={isDark}>
              Compétences
            </SectionLabel>

            <SectionTitle $isDark={isDark}>
              Mon expertise technique
            </SectionTitle>

            <SectionText $isDark={isDark}>
              Les technologies, frameworks et outils que j'utilise
              dans mes projets de développement web et mobile.
            </SectionText>
          </SectionHeader>

          <SkillsGrid>

            {skills.map((category) => (
              <SkillCard
                key={category.title}
                $isDark={isDark}
              >

                <SkillHeader $isDark={isDark}>
                  {category.icon}
                  {category.title}
                </SkillHeader>

                <SkillDescription $isDark={isDark}>
                  {category.description}
                </SkillDescription>

                <SkillList>
                  {category.items.map((name) => (
                    <SkillBadge
                      key={name}
                      $isDark={isDark}
                    >
                      <FaCode />
                      {name}
                    </SkillBadge>
                  ))}
                </SkillList>

              </SkillCard>
            ))}

          </SkillsGrid>

        </Container>
      </Section>

      {/* =====================================================
          CONTACT CTA
      ===================================================== */}

      <Section id="contact" $isDark={isDark}>
        <Container>

          <ContactCTA $isDark={isDark}>

            <div>
              <SectionLabel $isDark={isDark}>
                Une opportunité ?
              </SectionLabel>

              <SectionTitle $isDark={isDark}>
                Travaillons ensemble.
              </SectionTitle>

              <SectionText $isDark={isDark}>
                Vous êtes recruteur, entreprise ou porteur de projet ?
                Je serais heureux d'échanger avec vous et de mettre
                mes compétences au service de vos projets.
              </SectionText>
            </div>

            <CTAButtons>

              <PrimaryButton to="/contacts">
                Me contacter
                <FaArrowRight />
              </PrimaryButton>

              <SecondaryButton
                href="mailto:dosso070000@gmail.com?subject=Opportunité professionnelle"
                $isDark={isDark}
              >
                <FaEnvelope />
                Email
              </SecondaryButton>

            </CTAButtons>

          </ContactCTA>

          <SocialBar>

            <SocialButton
              href="https://github.com/SouleymaneDosso"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              $isDark={isDark}
            >
              <FaGithub />
            </SocialButton>

            <SocialButton
              href="https://www.linkedin.com/in/souleymane-dosso-50709a418/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              $isDark={isDark}
            >
              <FaLinkedin />
            </SocialButton>

            <SocialButton
              href="https://wa.me/225712150062"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              $isDark={isDark}
            >
              <FaWhatsapp />
            </SocialButton>

            <SocialButton
              href="mailto:dosso070000@gmail.com"
              aria-label="Email"
              $isDark={isDark}
            >
              <FaEnvelope />
            </SocialButton>

          </SocialBar>

        </Container>
      </Section>

      {/* =====================================================
          MODAL PHOTO
      ===================================================== */}

      {modalOpen && (
        <Modal
          onClick={() => setModalOpen(false)}
          role="presentation"
        >

          <CloseButton
            type="button"
            onClick={() => setModalOpen(false)}
            aria-label="Fermer"
          >
            <FaTimes />
          </CloseButton>

          <ModalImage
            src={avatarPath}
            alt="Dosso Souleymane"
            onClick={(event) => event.stopPropagation()}
          />

        </Modal>
      )}

      {/* =====================================================
          SCROLL TOP
      ===================================================== */}

      <ScrollTop
        type="button"
        $visible={showScrollTop}
        onClick={scrollToTop}
        aria-label="Retour en haut"
      >
        <FaArrowUp />
      </ScrollTop>

    </Page>
  );
}

export default Accueil;
