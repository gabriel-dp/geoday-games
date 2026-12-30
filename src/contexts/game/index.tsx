"use client";

import { createContext, useCallback, useEffect, useState } from "react";

import { Country } from "@/types/country";
import { GameContextI, GameRound, GameMode, State, initialRound, initialState } from "@/types/game";
import { FetchStatus } from "@/hooks/useFetchData";
import useStoredState from "@/hooks/useStoredState";
import { useDictionary, getDailyAnswer } from "@/utils/countryUtils";
import { hasExpired, getTodayString } from "@/utils/dateUtils";
import { useCountries } from "@/hooks/useCountries";
import useStats from "@/contexts/stats/useStats";

export const GameContext = createContext<GameContextI>(initialState());

const STORAGE_KEYS: Record<GameMode, string> = {
  hints: "hintsDaily",
  flag: "flagDaily",
};

const pendingResults = new Map<string, Promise<boolean>>();

export function GameProvider(props: { children: React.ReactNode; mode: GameMode }) {
  // Game data
  const { recordResult } = useStats();
  const [storedDaily, setDaily] = useStoredState<GameRound>(STORAGE_KEYS[props.mode], initialRound());
  const daily: GameRound = hasExpired(new Date(storedDaily.expirationTime)) ? initialRound() : storedDaily;
  const [infiniteGame, setInfiniteGame] = useState<GameRound | null>(null);
  const game: GameRound = infiniteGame ?? daily;

  // Countries data
  const [data, requestStatus] = useCountries();
  const dictionary = useDictionary(data);
  const [infiniteAnswer, setInfiniteAnswer] = useState<string | null>(null);
  const answer = infiniteAnswer ?? (data.length > 0 ? getDailyAnswer(dictionary, props.mode) : "");

  // Controls status based on requestStatus
  const [status, setStatus] = useState<FetchStatus>(FetchStatus.IDLE);
  useEffect(() => {
    const TIME = 2000;
    switch (requestStatus) {
      case "success":
        if (data.length === 0) break;
        const successTimer = setTimeout(() => setStatus(FetchStatus.SUCCESS), TIME);
        return () => clearTimeout(successTimer);
      case "error":
        const errorTimer = setTimeout(() => setStatus(FetchStatus.ERROR), TIME);
        return () => clearTimeout(errorTimer);
      default:
        setStatus(requestStatus);
    }
  }, [requestStatus, data.length]);

  // Resets daily data if it has expired
  useEffect(() => {
    if (daily !== storedDaily) setDaily(daily);
  }, [daily, storedDaily, setDaily]);

  const updateGame = useCallback(
    (update: Partial<GameRound>) => {
      if (infiniteGame !== null) {
        setInfiniteGame((previous) => (previous === null ? previous : { ...previous, ...update }));
      } else {
        setDaily((previous) => ({ ...previous, ...update }));
      }
    },
    [infiniteGame, setDaily],
  );

  // Controls the game state based on request status
  useEffect(() => {
    if (game.state === State.IDLE && status === FetchStatus.SUCCESS) {
      updateGame({ state: State.PLAYING });
    }
  }, [game.state, status, updateGame]);

  // Record result when game transitions to finished
  useEffect(() => {
    if (daily.state === State.FINISHED) {
      recordResult({
        won: !daily.hasFofeited,
        attempts: daily.attempts.length,
        usedHints: daily.usedHints,
        usedMap: daily.usedMap,
        forfeited: daily.hasFofeited,
      });
    }
  }, [daily, recordResult]);

  // Submit result to global stats anonymously when game ends
  useEffect(() => {
    if (daily.state !== State.FINISHED || daily.globalSynced) return;
    const resultKey = `${props.mode}:${new Date(daily.expirationTime).toISOString()}`;
    let request = pendingResults.get(resultKey);
    if (!request) {
      request = fetch("/api/global-stats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: props.mode,
          date: getTodayString(),
          attempts: daily.attempts.length,
          won: !daily.hasFofeited,
        }),
      })
        .then((res) => res.ok)
        .catch(() => false)
        .finally(() => pendingResults.delete(resultKey));
      pendingResults.set(resultKey, request);
    }
    request.then((success) => {
      if (success) {
        setDaily((previous) =>
          new Date(previous.expirationTime).toISOString() === new Date(daily.expirationTime).toISOString() &&
          previous.state === State.FINISHED &&
          !previous.globalSynced
            ? { ...previous, globalSynced: true }
            : previous,
        );
      }
    });
  }, [daily, props.mode, setDaily]);

  const registerAttempt = (country: Country): void => {
    if (status !== FetchStatus.SUCCESS || game.attempts.includes(country.id)) return;
    updateGame({
      attempts: [...game.attempts, country.id],
      state: country.id === answer ? State.FINISHED : State.PLAYING,
    });
  };

  const forfeit = () => {
    updateGame({ state: State.FINISHED, hasFofeited: true });
  };

  const usedHints = () => {
    updateGame({ usedHints: true });
  };

  const usedMap = () => {
    updateGame({ usedMap: true });
  };

  const changeToInfinite = () => {
    if (game.state === State.FINISHED && data.length > 0) {
      setInfiniteAnswer(getDailyAnswer(dictionary, props.mode + Math.random()));
      setInfiniteGame({ ...initialRound(), state: State.PLAYING });
    }
  };

  const value = {
    daily: game,
    data: {
      status,
      dictionary,
      answer,
      mode: props.mode,
    },
    functions: {
      registerAttempt,
      forfeit,
      usedHints,
      usedMap,
      changeToInfinite,
    },
  };

  return <GameContext.Provider value={value}>{props.children}</GameContext.Provider>;
}
