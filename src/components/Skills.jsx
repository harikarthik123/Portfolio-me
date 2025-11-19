// src/components/Skills.jsx
import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaPython, FaDatabase, FaBrain } from "react-icons/fa";

const Section = styled.section`
  min-height: 80vh;
  background: #0b0b0b;
  color: white;
  padding: 4rem 2rem;
`;

const Heading = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 2rem;
  color: #00d4ff;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 2rem;
  justify-items: center;
`;

const Card = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 1rem;
  padding: 2rem;
  text-align: center;
  width: 180px;
  transition: transform 0.3s;
  box-shadow: 0 8px 20px rgba(0,0,0,0.3);

  svg {
    font-size: 3rem;
    margin-bottom: 1rem;
    color: #00d4ff;
  }
`;

const Label = styled.h3`
  font-size: 1rem;
  margin-top: 0.5rem;
`;

export default function Skills() {
  const skills = [
    { name: "React", icon: <FaReact /> },
    { name: "Node.js", icon: <FaNodeJs /> },
    
    { name: "MongoDB", icon: <FaDatabase /> },
    { name: "AI/LLMs [OLLAMA MODELS]", icon: <FaBrain /> },
    { name: "Python", icon: <FaPython /> },
  ];

  return (
    <Section id="skills">
      <Heading>Skills</Heading>
      <Grid>
        {skills.map((s, i) => (
          <Card
            key={i}
            whileHover={{ scale: 1.1, rotate: 2 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            viewport={{ once: true }}
          >
            {s.icon}
            <Label>{s.name}</Label>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
