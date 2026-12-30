"use client";

import styled, { keyframes } from "styled-components";

export const TableContainer = styled.div`
  width: 100%;
  height: 100%;
  padding: 0rem calc(50% - (50rem / 2));
  padding-bottom: 1rem;
  overflow-y: auto;

  thead {
    position: sticky;
    top: 0;
  }

  * {
    transition: all 0.25s ease-in-out;
  }
`;

export const TableAttempts = styled.table`
  width: 100%;
`;

export const Categories = styled.tr`
  width: 100%;
  height: 5rem;
  padding: 0 1rem;
  box-shadow: 0 1rem 1rem -1.25rem #00000077;
  border-bottom: 1px solid ${(props) => props.theme.primary}22;

  display: flex;
  flex-direction: row;
`;

export const Category = styled.th`
  width: 100%;
  background-color: ${(props) => props.theme.background};
  color: ${(props) => props.theme.primary};
  font-size: 0.75rem;
  font-weight: bold;
  white-space: nowrap;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 0.25rem;

  .icon {
    font-size: 1.25rem;
  }

  @media screen and (max-width: 480px) {
    font-size: 0.625rem;
  }
`;

export const CountryName = styled.td`
  color: ${(props) => props.theme.primary};
  font-size: 0.875rem;
  margin-top: 1rem;
  margin-bottom: 1rem;
  padding: 0 1rem;

  &.forfeited {
    margin-top: 5rem;
  }

  display: flex;
  flex-direction: row;
  gap: 0.5rem;
`;

export const Attempt = styled.tr`
  height: 5rem;
  margin-bottom: 1.5rem;
  padding: 0 1rem;

  display: flex;
  flex-direction: row;
  gap: 0rem;

  @media screen and (max-width: 480px) {
    height: 4.5rem;
  }
`;

export const AttemptCategory = styled.td`
  height: 100%;
  width: 100%;
  aspect-ratio: 1;
  font-size: 0.875rem;
  z-index: -1;

  display: flex;
  align-items: center;
  justify-content: center;
`;

const popIn = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.5) translateY(1rem);
  }
  60% {
    transform: scale(1.1) translateY(0);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
`;

const bounce = keyframes`
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  30% {
    transform: translateY(-0.75rem) rotate(-8deg);
  }
  60% {
    transform: translateY(-0.35rem) rotate(8deg);
  }
`;

export const Congratulations = styled.td`
  margin-top: 3rem;
  margin-bottom: 1rem;
  padding: 0 1rem;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  text-align: center;

  animation: ${popIn} 0.6s ease-out both;

  .flag {
    user-select: none;
    font-size: 4rem;
    line-height: 1;
    animation: ${bounce} 1.5s ease-in-out infinite;
    margin-bottom: 0.5rem;
    filter: drop-shadow(0 0 1px rgba(255, 255, 255, 1));
  }

  h2 {
    color: ${(props) => props.theme.primary};
    font-size: 1.5rem;
    font-weight: bold;
  }

  p {
    color: ${(props) => props.theme.primary};
    font-size: 0.875rem;
  }
`;

export const InfiniteCell = styled.td`
  padding: 1rem 0;
  text-align: center;
`;

export const InfiniteButton = styled.button`
  background: ${(props) => props.theme.background};
  color: ${(props) => props.theme.primary};
  border: 1px solid ${(props) => props.theme.primary};
  border-radius: 0.5rem;
  cursor: pointer;
  font-size: 1rem;
  padding: 1rem 1.25rem;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;
