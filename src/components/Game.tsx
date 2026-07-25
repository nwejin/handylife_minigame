"use client";

import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { QUESTIONS } from "@/data/questions";
import { TOTAL_QUESTIONS } from "@/lib/constants";
import { calcGrade, calcScore, calcStars } from "@/lib/scoring";
import { addAttempt, loadRanking, rankOf } from "@/lib/ranking";
import type { Attempt, Phase, RankRecord } from "@/lib/types";

import StartScreen from "@/components/screens/StartScreen";
import NicknameScreen from "@/components/screens/NicknameScreen";
import StoryScreen from "@/components/screens/StoryScreen";
import QuizScreen from "@/components/screens/QuizScreen";
import FeedbackScreen from "@/components/screens/FeedbackScreen";
import ResultScreen from "@/components/screens/ResultScreen";
import DetailScreen from "@/components/screens/DetailScreen";
import RankingScreen from "@/components/screens/RankingScreen";

interface State {
  phase: Phase;
  nickname: string;
  employeeId: string; // 사번 (어드민 전용, 랭킹 미노출)
  current: number; // 0-based 문항 인덱스
  answers: number[]; // 문항별 선택 인덱스 (제출된 것만 채워짐)
  selected: number | null; // 현재 문항의 선택(제출 전)
  rankingOrigin: "start" | "detail"; // 랭킹 화면 진입 경로 (뒤로가기 분기용)
}

type Action =
  | { type: "goNickname" }
  | { type: "setNickname"; value: string }
  | { type: "setEmployeeId"; value: string }
  | { type: "goStory" }
  | { type: "startQuiz" }
  | { type: "select"; index: number }
  | { type: "submit" }
  | { type: "next" }
  | { type: "goDetail" }
  | { type: "goRanking" }
  | { type: "goRankingFromStart" }
  | { type: "goHome" }
  | { type: "back" };

const initialState: State = {
  phase: "start",
  nickname: "",
  employeeId: "",
  current: 0,
  answers: [],
  selected: null,
  rankingOrigin: "detail",
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "goNickname":
      return { ...state, phase: "nickname" };
    case "setNickname":
      return { ...state, nickname: action.value };
    case "setEmployeeId":
      return { ...state, employeeId: action.value };
    case "goStory":
      return { ...state, phase: "story" };
    case "startQuiz":
      return { ...state, phase: "quiz", current: 0, answers: [], selected: null };
    case "select":
      return { ...state, selected: action.index };
    case "submit": {
      if (state.selected === null) return state;
      const answers = [...state.answers];
      answers[state.current] = state.selected;
      return { ...state, answers, phase: "feedback" };
    }
    case "next": {
      const isLast = state.current >= TOTAL_QUESTIONS - 1;
      if (isLast) return { ...state, phase: "result" };
      return {
        ...state,
        current: state.current + 1,
        selected: null,
        phase: "quiz",
      };
    }
    case "goDetail":
      return { ...state, phase: "detail" };
    case "goRanking":
      return { ...state, phase: "ranking", rankingOrigin: "detail" };
    case "goRankingFromStart":
      return { ...state, phase: "ranking", rankingOrigin: "start" };
    case "goHome":
      return initialState;
    case "back": {
      switch (state.phase) {
        case "nickname":
          return { ...state, phase: "start" };
        case "story":
          return { ...state, phase: "nickname" };
        // quiz·feedback은 답 노출 방지를 위해 뒤로가기 미제공
        case "detail":
          return { ...state, phase: "result" };
        case "ranking":
          return {
            ...state,
            phase: state.rankingOrigin === "start" ? "start" : "detail",
          };
        default:
          return state;
      }
    }
    default:
      return state;
  }
}

export default function Game() {
  const [state, dispatch] = useReducer(reducer, initialState);

  // 문항별 정오 (제출된 것만 유효)
  const correctFlags = useMemo(
    () => state.answers.map((a, i) => a === QUESTIONS[i].answerIndex),
    [state.answers],
  );
  const correctCount = correctFlags.filter(Boolean).length;

  // 최종 결과 (result 단계 진입 시 확정)
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [ranking, setRanking] = useState<RankRecord[]>([]);
  const [myId, setMyId] = useState<string | null>(null);
  const savedRef = useRef(false);

  useEffect(() => {
    if (state.phase !== "result" || savedRef.current) return;
    savedRef.current = true;

    const built: Attempt = {
      nickname: state.nickname.trim(),
      employeeId: state.employeeId.trim(),
      answers: state.answers,
      correct: correctFlags,
      score: calcScore(correctCount),
      stars: calcStars(correctCount),
      grade: calcGrade(correctCount),
      playedAt: new Date().toISOString(),
    };
    setAttempt(built);
    // Supabase에 저장 후 갱신된 랭킹·내 레코드 id 반영 (비동기)
    void (async () => {
      const { ranking: next, myId: mine } = await addAttempt(built);
      setRanking(next);
      setMyId(mine);
    })();
  }, [
    state.phase,
    state.nickname,
    state.employeeId,
    state.answers,
    correctFlags,
    correctCount,
  ]);

  // 랭킹 화면 진입 시마다 최신 랭킹 새로고침(다른 참가자 반영)
  useEffect(() => {
    if (state.phase !== "ranking") return;
    void loadRanking().then(setRanking);
  }, [state.phase]);

  switch (state.phase) {
    case "start":
      return (
        <StartScreen
          onStart={() => dispatch({ type: "goNickname" })}
          onRanking={() => dispatch({ type: "goRankingFromStart" })}
        />
      );

    case "nickname":
      return (
        <NicknameScreen
          value={state.nickname}
          employeeId={state.employeeId}
          onChange={(v) => dispatch({ type: "setNickname", value: v })}
          onEmployeeIdChange={(v) =>
            dispatch({ type: "setEmployeeId", value: v })
          }
          onNext={() => dispatch({ type: "goStory" })}
          onBack={() => dispatch({ type: "back" })}
        />
      );

    case "story":
      return (
        <StoryScreen
          onStart={() => dispatch({ type: "startQuiz" })}
          onBack={() => dispatch({ type: "back" })}
        />
      );

    case "quiz":
      return (
        <QuizScreen
          question={QUESTIONS[state.current]}
          index={state.current}
          selected={state.selected}
          gaugeFilled={correctCount}
          onSelect={(i) => dispatch({ type: "select", index: i })}
          onSubmit={() => dispatch({ type: "submit" })}
        />
      );

    case "feedback": {
      const q = QUESTIONS[state.current];
      const chosen = state.answers[state.current];
      const isCorrect = chosen === q.answerIndex;
      return (
        <FeedbackScreen
          question={q}
          chosen={chosen}
          isCorrect={isCorrect}
          gaugeFilled={correctCount}
          isLast={state.current >= TOTAL_QUESTIONS - 1}
          onNext={() => dispatch({ type: "next" })}
        />
      );
    }

    case "result":
      return attempt ? (
        <ResultScreen
          attempt={attempt}
          onDetail={() => dispatch({ type: "goDetail" })}
        />
      ) : null;

    case "detail":
      return attempt ? (
        <DetailScreen
          attempt={attempt}
          onRanking={() => dispatch({ type: "goRanking" })}
          onBack={() => dispatch({ type: "back" })}
        />
      ) : null;

    case "ranking":
      return (
        <RankingScreen
          ranking={ranking}
          myRank={myId ? rankOf(ranking, myId) : -1}
          myId={myId}
          onBack={() => dispatch({ type: "back" })}
          onHome={() => dispatch({ type: "goHome" })}
        />
      );

    default:
      return null;
  }
}
