
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PATHS, PathConfig } from "@/lib/constants";
import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";

interface CompassProps {
    onHoverPath: (path: PathConfig | null) => void;
}

const RADIUS = 150;
const CENTER = 200;
const INNER_RADIUS = 40; // Don't make it a full pie, make it a donut/wheel
const STROKE_WIDTH = 2;

function getCoordinatesForAngle(angleInDegrees: number, offsetRadius: number = 0) {
    const angleInRadians = (angleInDegrees - 90) * (Math.PI / 180.0);
    return {
        x: CENTER + (RADIUS + offsetRadius) * Math.cos(angleInRadians),
        y: CENTER + (RADIUS + offsetRadius) * Math.sin(angleInRadians),
    };
}

function getInnerCoordinatesForAngle(angleInDegrees: number) {
    const angleInRadians = (angleInDegrees - 90) * (Math.PI / 180.0);
    return {
        x: CENTER + INNER_RADIUS * Math.cos(angleInRadians),
        y: CENTER + INNER_RADIUS * Math.sin(angleInRadians),
    };
}

export default function Compass({ onHoverPath }: CompassProps) {
    const router = useRouter();
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    const handleHover = (path: PathConfig | null) => {
        setHoveredId(path?.id || null);
        onHoverPath(path);
    };

    const handleClick = (pathId: string) => {
        router.push(`/path/${pathId}`);
    };

    return (
        <div className="relative w-full max-w-lg mx-auto aspect-square flex items-center justify-center">
            {/* Glow Effect behind the compass based on hovered color */}
            <AnimatePresence>
                {hoveredId && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 0.2, scale: 1.1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 rounded-full blur-3xl z-0"
                        style={{
                            background: `radial-gradient(circle, ${PATHS.find((p) => p.id === hoveredId)?.gradientStart
                                }, transparent 70%)`,
                        }}
                    />
                )}
            </AnimatePresence>

            <svg
                viewBox="0 0 400 400"
                className="w-full h-full z-10 drop-shadow-2xl"
            >
                <defs>
                    {PATHS.map((path) => (
                        <linearGradient
                            key={path.id}
                            id={`grad-${path.id}`}
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="100%"
                        >
                            <stop offset="0%" stopColor={path.gradientStart} />
                            <stop offset="100%" stopColor={path.gradientEnd} />
                        </linearGradient>
                    ))}
                </defs>

                {PATHS.map((path, index) => {
                    const sliceAngle = 360 / PATHS.length;
                    const startAngle = index * sliceAngle;
                    const endAngle = (index + 1) * sliceAngle;

                    // Outer points
                    const start = getCoordinatesForAngle(startAngle);
                    const end = getCoordinatesForAngle(endAngle);

                    // Inner points (for donut shape)
                    const innerStart = getInnerCoordinatesForAngle(startAngle);
                    const innerEnd = getInnerCoordinatesForAngle(endAngle);

                    // SVG Path command
                    const d = [
                        `M ${start.x} ${start.y}`,
                        `A ${RADIUS} ${RADIUS} 0 0 1 ${end.x} ${end.y}`,
                        `L ${innerEnd.x} ${innerEnd.y}`,
                        `A ${INNER_RADIUS} ${INNER_RADIUS} 0 0 0 ${innerStart.x} ${innerStart.y}`,
                        "Z",
                    ].join(" ");

                    const isHovered = hoveredId === path.id;

                    // Calculate label position (midpoint of slice, slightly outside)
                    const midAngle = startAngle + sliceAngle / 2;
                    const labelPos = getCoordinatesForAngle(midAngle, 30); // 30px offset
                    const iconPos = getCoordinatesForAngle(midAngle, -40); // Inside the slice

                    return (
                        <g
                            key={path.id}
                            onMouseEnter={() => handleHover(path)}
                            onMouseLeave={() => handleHover(null)}
                            onClick={() => handleClick(path.id)}
                            className="cursor-pointer group"
                            style={{ transformOrigin: `${CENTER}px ${CENTER}px` }}
                        >
                            <motion.path
                                d={d}
                                fill={`url(#grad-${path.id})`}
                                stroke="rgba(255,255,255,0.1)"
                                strokeWidth={STROKE_WIDTH}
                                initial={{ scale: 1 }}
                                animate={{
                                    scale: isHovered ? 1.05 : 1,
                                    filter: isHovered ? "brightness(1.2)" : "brightness(1.0)",
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            />

                            {/* Optional: Add icons or text inside if needed, but let's keep it clean */}
                        </g>
                    );
                })}

                {/* Center decorative element */}
                <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={INNER_RADIUS - 5}
                    fill="#0f172a"
                    stroke="#334155"
                    className="pointer-events-none"
                />

                {/* Dynamic Center Text or Icon */}
                <foreignObject x={CENTER - 20} y={CENTER - 20} width={40} height={40} className="pointer-events-none">
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <div className="w-2 h-2 bg-slate-500 rounded-full animate-pulse" />
                    </div>
                </foreignObject>
            </svg>

            {/* Labels positioned absolutely around the compass */}
            <div className="absolute inset-0 pointer-events-none">
                {PATHS.map((path, index) => {
                    const sliceAngle = 360 / PATHS.length;
                    const midAngle = index * sliceAngle + sliceAngle / 2;
                    // Calculate label position (midpoint of slice, clearly outside)
                    // We need to do this in JS to map to percentage or pixels relative to container
                    // Center is 50%, Radius is like 35-40% of container.
                    // Let's us trigonometric layout
                    const angleRad = (midAngle - 90) * (Math.PI / 180);
                    const radiusPercent = 42; // Distance from center in percent
                    const x = 50 + radiusPercent * Math.cos(angleRad);
                    const y = 50 + radiusPercent * Math.sin(angleRad);

                    const isHovered = hoveredId === path.id;

                    return (
                        <motion.div
                            key={path.id}
                            className="absolute text-xs font-medium tracking-wider text-slate-400 uppercase transition-colors"
                            style={{
                                left: `${x}%`,
                                top: `${y}%`,
                                transform: 'translate(-50%, -50%)',
                            }}
                            animate={{
                                opacity: hoveredId ? (isHovered ? 1 : 0.3) : 0.7,
                                scale: isHovered ? 1.1 : 1,
                                color: isHovered ? '#fff' : '#94a3b8'
                            }}
                        >
                            {path.title}
                        </motion.div>
                    )
                })}
            </div>
        </div>
    );
}
