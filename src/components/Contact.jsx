// src/components/Contact.jsx
import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6"; // ✅ WhatsApp from react-icons

const Section = styled.section`
  min-height: 60vh;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
  padding: 4rem 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: background 0.3s, color 0.3s;
`;

const Heading = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.accent};
`;

const SubText = styled.p`
  text-align: center;
  max-width: 600px;
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 3rem;
  opacity: 0.9;
`;

const Links = styled.div`
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  justify-content: center;
`;

const IconButton = styled.a`
  font-size: 2rem;
  color: ${({ theme }) => theme.text};
  background: ${({ theme }) => theme.accent}22;
  padding: 1rem;
  border-radius: 50%;
  transition: 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: ${({ theme }) => theme.accent};
    transform: scale(1.15) rotate(8deg);
  }
`;

export default function Contact() {
  return (
    <Section id="contact">
      <Heading>Let’s Connect 🚀</Heading>
      <SubText>
        Whether you’re looking to collaborate, have an opportunity, or just want
        to say hi — I’d love to hear from you. Let’s build something amazing
        together!
      </SubText>

      <Links>
        <motion.div whileHover={{ scale: 1.2 }}>
          <IconButton
            href="https://www.linkedin.com/in/hari-karthik-a3a157350/"
            target="_blank"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </IconButton>
        </motion.div>

        <motion.div whileHover={{ scale: 1.2 }}>
          <IconButton
            href="https://github.com/harikarthik123"
            target="_blank"
            aria-label="GitHub"
          >
            <FaGithub />
          </IconButton>
        </motion.div>

        <motion.div whileHover={{ scale: 1.2 }}>
          {/* ✅ Replace with your WhatsApp number in international format */}
          <IconButton
            href="https://wa.me/8248464834"
            target="_blank"
            aria-label="WhatsApp"
          >
            <FaWhatsapp />
          </IconButton>
        </motion.div>
      </Links>
    </Section>
  );
}
