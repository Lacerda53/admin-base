"use client";

import { useEffect, useRef } from "react";

interface CircularTextProps {
  text: string;
  radius?: number;
  fontSize?: string;
  fontWeight?: string;
  letterSpacing?: string;
  color?: string;
  containerSize?: number;
}

export default function CircularText({
  text,
  radius = 100,
  fontSize = "1.5rem",
  fontWeight = "bold",
  letterSpacing = "0.1em",
  color = "black",
  containerSize = 300,
}: CircularTextProps) {
  const textRef = useRef<HTMLDivElement>(null);
  const characters = text.split("");

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;

    const letters = element.getElementsByClassName("letter");
    const deg = 360 / letters.length;

    for (let i = 0; i < letters.length; i++) {
      const letter = letters[i] as HTMLElement;
      letter.style.transform = `rotate(${i * deg}deg)`;
    }
  }, [text]);

  return (
    <div
      className="relative mx-auto"
      style={{ width: `${containerSize}px`, height: `${containerSize}px` }}
    >
      <div ref={textRef} className="absolute inset-0 w-full h-full">
        {characters.map((char, i) => (
          <span
            key={i}
            className="letter absolute left-1/2"
            style={{
              height: `${containerSize}px`,
              width: "20px",
              textAlign: "center",
              fontSize,
              fontWeight,
              letterSpacing,
              color,
              transformOrigin: `0 ${radius}px`,
            }}
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  );
}
