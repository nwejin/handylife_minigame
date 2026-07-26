"use client";

import { useEffect, useRef, useState } from "react";

export interface TypeSegment {
  text: string;
  className?: string;
}

interface Props {
  segments: TypeSegment[];
  /** 글자당 간격(ms) */
  speed?: number;
  /** 시작 지연(ms) */
  startDelay?: number;
  /** true가 되면 즉시 전체 표시(스킵) */
  skip?: boolean;
  /** 타이핑 완료 시 1회 호출 */
  onDone?: () => void;
  className?: string;
}

/**
 * 세그먼트(스타일 구간)를 유지하며 한 글자씩 타이핑되는 텍스트.
 * 줄바꿈(\n)은 whitespace-pre-line으로 표현한다.
 */
export default function Typewriter({
  segments,
  speed = 45,
  startDelay = 250,
  skip = false,
  onDone,
  className = "",
}: Props) {
  const total = segments.reduce((sum, s) => sum + s.text.length, 0);
  const [count, setCount] = useState(0);

  // 실행 중 타이머 핸들 & onDone 1회 보장
  const intervalRef = useRef<ReturnType<typeof setInterval>>(undefined);
  const startRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const doneRef = useRef(false);

  // onDone 최신값을 effect 재실행 없이 참조
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  const finish = () => {
    if (!doneRef.current) {
      doneRef.current = true;
      onDoneRef.current?.();
    }
  };

  useEffect(() => {
    // 모션 최소화 설정이면 즉시 전체 표시
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      const doneId = setTimeout(() => {
        setCount(total);
        finish();
      }, 0);
      return () => clearTimeout(doneId);
    }

    let i = 0;
    startRef.current = setTimeout(() => {
      intervalRef.current = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= total) {
          clearInterval(intervalRef.current);
          finish();
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(startRef.current);
      clearInterval(intervalRef.current);
    };
  }, [total, speed, startDelay]);

  // 스킵 — 즉시 전체 표시
  useEffect(() => {
    if (!skip) return;
    clearTimeout(startRef.current);
    clearInterval(intervalRef.current);
    const id = setTimeout(() => {
      setCount(total);
      finish();
    }, 0);
    return () => clearTimeout(id);
  }, [skip, total]);

  return (
    <p className={`whitespace-pre-line ${className}`}>
      {segments.map((seg, idx) => {
        const start = segments
          .slice(0, idx)
          .reduce((n, s) => n + s.text.length, 0);
        const shown = Math.max(0, Math.min(seg.text.length, count - start));
        if (shown === 0) return null;
        return (
          <span key={idx} className={seg.className}>
            {seg.text.slice(0, shown)}
          </span>
        );
      })}
      {count < total && (
        <span className="ml-0.5 inline-block animate-pulse text-sage-soft">
          ▍
        </span>
      )}
    </p>
  );
}
