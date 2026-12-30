"use client";

import styled from "styled-components";

export const FlagGrid = styled.div`
  position: relative;
  width: min(420px, 88vw);
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  border-radius: 0.5rem;
  outline: 1px solid ${(props) => props.theme.primary}33;
  background-color: ${(props) => props.theme.light};
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.25);
  flex-shrink: 0;
`;

export const FlagImage = styled.img`
  grid-column: 1 / -1;
  grid-row: 1 / -1;
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: auto 3 / 2;
`;

export const FlagPiece = styled.div<{ $revealed: boolean }>`
  position: relative;
  background-color: ${(props) => props.theme.light};
  opacity: ${(props) => (props.$revealed ? 0 : 1)};
  transition: ${(props) => (props.$revealed ? "opacity 0.4s ease-out" : "none")};
`;
