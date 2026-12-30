"use client";

import { useMemo } from "react";

import { seededShuffle } from "@/utils/randomUtils";
import { FlagGrid, FlagImage, FlagPiece } from "./styles";

const COLS = 3;
const ROWS = 2;
const TOTAL = COLS * ROWS;

interface FlagMosaicProps {
  flagUrl: string;
  revealedPieces: number;
  seed: string;
}

export default function FlagMosaic({ flagUrl, revealedPieces, seed }: FlagMosaicProps) {
  // Shuffle the grid indices to determine reveal order
  const revealOrder = useMemo(
    () =>
      seededShuffle(
        Array.from({ length: TOTAL }, (_, i) => i),
        seed,
      ),
    [seed],
  );

  const cells = useMemo(
    () =>
      Array.from({ length: TOTAL }, (_, gridIndex) => {
        const revealPosition = revealOrder.indexOf(gridIndex);
        const revealed = revealPosition < revealedPieces;
        return { gridIndex, revealed };
      }),
    [revealOrder, revealedPieces],
  );

  return (
    <FlagGrid>
      {flagUrl && <FlagImage src={flagUrl} alt="" />}
      {cells.map(({ gridIndex, revealed }) => (
        <FlagPiece
          key={gridIndex}
          $revealed={revealed}
          style={{ gridColumn: (gridIndex % COLS) + 1, gridRow: Math.floor(gridIndex / COLS) + 1 }}
        />
      ))}
    </FlagGrid>
  );
}
