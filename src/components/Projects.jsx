// src/components/Projects.jsx
import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import netflix from "../assets/netflix.png"
import mock from "../assets/mock.jpg"
import voice from "../assets/voice.jpg"
import studentPortal from "../assets/student-portal.png"
import student from "../assets/student.jpeg"

// Container
const Section = styled.section`
  min-height: 100vh;
  background: #111;
  color: white;
  padding: 4rem 2rem;
`;

// Title
const Heading = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 2rem;
  color: #00d4ff;
`;

// Grid
const Grid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

// Project Image
const Image = styled.img`
  width: 100%;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
  transition: transform 0.3s ease-in-out;
`;

// Card
const Card = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  padding: 1.5rem;
  border-radius: 1rem;
  box-shadow: 0 8px 20px rgba(0,0,0,0.3);
  transition: transform 0.3s;
  &:hover {
    transform: translateY(-8px);
    ${Image} {
      transform: scale(1.05);
    }
  }
`;

// Title & Desc
const Title = styled.h3`
  margin-bottom: 0.5rem;
  color: #00d4ff;
`;

const Desc = styled.p`
  font-size: 0.9rem;
  margin-bottom: 1rem;
  opacity: 0.8;
`;

// Tech Tags
const Tags = styled.div`
  margin-bottom: 1rem;
  span {
    display: inline-block;
    background: #00d4ff22;
    color: #00d4ff;
    padding: 0.3rem 0.7rem;
    margin: 0.2rem;
    border-radius: 0.5rem;
    font-size: 0.8rem;
  }
`;

// Buttons
const Links = styled.div`
  display: flex;
  gap: 1rem;
`;

const Button = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #00d4ff;
  color: black;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-weight: bold;
  text-decoration: none;
  transition: 0.3s;
  &:hover {
    background: #00aacc;
    color: white;
  }
`;

// Motion Variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.3 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Projects() {
  const projects = [
    {
      title: "AI Mock Interview Platform",
      img: mock,
      desc: "An AI-driven mock interview tool using Llama2 with real-time Q&A and feedback.",
      tech: ["React", "Node.js", "Ollama LLM", "MongoDB"],
      github: "https://github.com/your-username/mock-interview",
      demo: "https://your-demo-link.com",
    },
    {
      title: "Netflix Clone",
      img: netflix,
      desc: "A Netflix-like platform fetching movies via TMDB API with authentication.",
      tech: ["React", "Firebase", "TMDB API"],
      github: "https://github.com/your-username/netflix-clone",
      demo: "https://your-demo-link.com",
    },
    {
      title: "Student Portal for Gate Pass, Outpass, Leave Management",
      img: student,
      desc: "A comprehensive student portal for managing gate passes, outpasses, and leave requests with a robust MERN stack backend.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      github: "https://github.com/your-username/student-portal",
      demo: "https://your-demo-link.com/student-portal",
    },
    {
      title: "VOICESCRIPT - Audio Transcription and Translation Tool",
      img: voice,
      desc: "An audio transcription and translation tool with support for multiple languages and export options.",
      tech: ["Python", "React", "Flask", "AssemblyAI", "Google Translate API"],
      github: "https://github.com/your-username/voicescript",
      demo: "https://voicescript-demo.com",
    },
  ];

  return (
    <Section id="projects">
      <Heading>Projects</Heading>
      <Grid
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {projects.map((p, index) => (
          <Card key={index} variants={cardVariants}>
            <Image src={p.img} alt={p.title} />
            <Title>{p.title}</Title>
            <Desc>{p.desc}</Desc>
            <Tags>
              {p.tech.map((t, i) => (
                <span key={i}>{t}</span>
              ))}
            </Tags>
            <Links>
              <Button href="https://github.com/harikarthik123" target="_blank">
                <FaGithub /> GitHub
              </Button>
              <Button href={p.demo} target="_blank">
                <FaExternalLinkAlt /> Live
              </Button>
            </Links>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
