import React from "react";
export function useReducedMotion(){ return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
const make = (tag: keyof React.JSX.IntrinsicElements) => React.forwardRef<any, any>(({initial,animate,transition,whileHover,whileTap,...props}, ref) => React.createElement(tag,{...props,ref}));
export const motion = new Proxy({}, { get: (_t, key) => make(key as keyof React.JSX.IntrinsicElements) }) as any;
