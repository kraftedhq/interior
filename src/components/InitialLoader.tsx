'use client';

import { useEffect, useState } from 'react';

export default function InitialLoader() {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const exitDelay = reducedMotion ? 0 : 2100;
    const removeDelay = reducedMotion ? 450 : 2500;
    const exitTimer = window.setTimeout(() => setIsExiting(true), exitDelay);
    const removeTimer = window.setTimeout(() => setIsVisible(false), removeDelay);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="initial-loader" data-exiting={isExiting} role="status" aria-label="Building the page">
      <div className="initial-loader__content">
        <svg
          className="initial-loader__building"
          viewBox="0 0 280 230"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true">
          <g className="initial-loader__piece initial-loader__piece--frame" stroke="#34332F" strokeWidth="1.4">
            <path d="M95 190V49H170L191 60V190H95Z" />
            <path d="M170 49V190M95 49L116 60H191" />
          </g>
          <g className="initial-loader__piece initial-loader__piece--floor" stroke="#77756B" strokeWidth="1.1">
            <path d="M95 70H170L191 81M95 92H170L191 103M95 114H170L191 125M95 136H170L191 147M95 158H170L191 169M95 180H170L191 191" />
          </g>
          <g className="initial-loader__piece initial-loader__piece--windows" stroke="#77756B" strokeWidth="1">
            <path d="M112 49V190M130 49V190M149 49V190M181 60V190" />
            <path d="M102 70H161M102 92H161M102 114H161M102 136H161M102 158H161M102 180H161" />
          </g>
          <g className="initial-loader__piece initial-loader__piece--roof" stroke="#34332F" strokeWidth="1.4">
            <path d="M95 49H170L191 60H116L95 49Z" />
          </g>
          <g className="initial-loader__piece initial-loader__piece--ground" stroke="#A5A294" strokeWidth="1">
            <path d="M31 199H249" />
          </g>
          <g
            className="initial-loader__piece initial-loader__piece--grass"
            stroke="#7C876E"
            strokeWidth="1.2"
            strokeLinecap="round">
            <path d="M48 198L52 189M52 198L59 191M60 198L62 188M214 198L218 190M219 198L226 191M229 198L232 188" />
          </g>
          <path className="initial-loader__accent" d="M170 49V38" stroke="#E8471F" strokeWidth="2" />
        </svg>

        <div className="initial-loader__caption">
          <span>XT / ARCHITECTS</span>
          <span className="initial-loader__progress" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
