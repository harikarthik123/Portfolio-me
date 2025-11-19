// src/components/HeroAbout.jsx
import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import pass from "../assets/passport.jpg";
import prof from "../assets/profile.jpg";

const Container = styled.section`
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 2rem;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
  transition: background 0.3s, color 0.3s;

  @media (max-width: 900px) {
    flex-direction: column;
    text-align: center;
    padding-top: 6rem; /* spacing because navbar is fixed */
  }
`;

const Text = styled(motion.div)`
  max-width: 550px;
`;

const Photo = styled(motion.img)`
  width: 280px;
  border-radius: 50%;
  box-shadow: 0 0 20px rgba(0,0,0,0.5);
  margin-top: 2rem;
`;

const Button = styled.button`
  background: ${({ theme }) => theme.accent};
  color: white;
  border: none;
  padding: 0.7rem 1.2rem;
  margin-right: 1rem;
  border-radius: 0.5rem;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
  &:hover {
    transform: scale(1.05);
    background: ${({ theme }) => theme.text};
    color: ${({ theme }) => theme.background};
  }
`;

export default function HeroAbout() {
  return (
    <Container>
      <Text
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1>
          Hello, I'm <span style={{ color: "#00d4ff" }}>Hari Karthik</span>
        </h1>
        <h2>Full-Stack Developer | AI Enthusiast</h2>
        <p style={{ marginTop: "1rem", lineHeight: "1.6" }}>
          I love crafting interactive and scalable web applications that blend{" "}
          <strong>modern design</strong> with <strong>cutting-edge AI</strong>.
          With experience in React, Node.js, and large language models, I focus
          on solving real-world problems through tech. <br />
          Always curious, always building 🚀.
        </p>
        <div style={{ marginTop: "1.5rem" }}>
          <a href="/resume.pdf" download>
            <Button>Download Resume</Button>
          </a>
          <a href="#contact">
            <Button>Contact Me</Button>
          </a>
        </div>
      </Text>

      <Photo
        src={prof}
        alt="Hari"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
      />
    </Container>
  );
}
