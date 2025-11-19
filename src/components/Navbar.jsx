// src/components/Navbar.jsx
import React from "react";
import styled from "styled-components";
import { Link } from "react-scroll";

const Nav = styled.nav`
  position: fixed;
  top: 0;
  width: 100%;
  background: rgba(20, 20, 20, 0.8);
  backdrop-filter: blur(10px);
  display: flex;
  justify-content: center;
  gap: 2rem;
  padding: 1rem;
  z-index: 1000;
`;

const NavLink = styled(Link)`
  color: white;
  cursor: pointer;
  font-weight: 500;
  &:hover {
    color: #00d4ff;
  }
`;

export default function Navbar() {
  return (
    <Nav>
      <NavLink to="hero" smooth duration={600}>Home</NavLink>
      <NavLink to="projects" smooth duration={600}>Projects</NavLink>
      <NavLink to="skills" smooth duration={600}>Skills</NavLink>
      <NavLink to="contact" smooth duration={600}>Contact</NavLink>
    </Nav>
  );
}
