// src/components/Footer.jsx
import React from "react";
import styled from "styled-components";
import { Link } from "react-scroll";

const Foot = styled.footer`
  background: ${({ theme }) => theme.card};
  text-align: center;
  padding: 1rem;
  margin-top: 2rem;
  font-size: 0.9rem;
`;

const Top = styled(Link)`
  display: block;
  margin-top: 0.5rem;
  color: ${({ theme }) => theme.accent};
  cursor: pointer;
  &:hover {
    text-decoration: underline;
  }
`;

export default function Footer() {
  return (
    <Foot>
     
      <Top to="hero" smooth duration={600}>Back to Top ↑</Top>
    </Foot>
  );
}
