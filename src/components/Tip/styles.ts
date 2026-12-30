"use client";

import styled, { keyframes } from "styled-components";

const attention = keyframes`
  0% { transform: translateY(0); }
  25% { transform: translateY(-0.2rem); }
  50% { transform: translateY(0); }
  75% { transform: translateY(-0.1rem); }
  100% { transform: translateY(0); }
`;

export const TipContainer = styled.div<{ $position: "top" | "bottom" }>`
  padding: 1rem 1.25rem;
  border-radius: 0.5rem;
  background-color: ${(props) => props.theme.primary};
  color: ${(props) => props.theme.primaryText};
  font-size: 1rem;
  width: fit-content;

  position: absolute;
  ${(props) => (props.$position === "top" ? "bottom: calc(100% + 1rem);" : "top: calc(100% + 1rem);")}
  right: 50%;
  translate: 50% 0;

  animation: ${attention} 1.25s ease-in-out infinite;
  &::after {
    content: "";
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    border-width: 0.5rem;
    border-style: solid;
    border-color: ${(props) => props.theme.primary} transparent transparent transparent;
    ${(props) => (props.$position === "top" ? "top: 100%;" : "bottom: 100%;")}
    ${(props) =>
      props.$position === "top"
        ? "border-color: " + props.theme.primary + " transparent transparent transparent;"
        : "border-color: transparent transparent " + props.theme.primary + " transparent;"}
  }

  p {
    text-align: center;
    text-wrap: balance;
  }
`;
