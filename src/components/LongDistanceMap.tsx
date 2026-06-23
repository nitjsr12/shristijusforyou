"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { longDistanceData } from "@/data/site-data";
import SectionTitle from "@/components/ui/SectionTitle";

/** Map lat/lng to SVG coords within India bounds */
function toMapXY(lat: number, lng: number, w: number, h: number) {
  const minLat = 8;
  const maxLat = 37;
  const minLng = 68;
  const maxLng = 97;
  const x = ((lng - minLng) / (maxLng - minLng)) * w;
  const y = ((maxLat - lat) / (maxLat - minLat)) * h;
  return { x, y };
}

// Simplified India outline for map feel
const INDIA_PATH =
  "M 95 420 L 72 380 L 55 340 L 48 300 L 42 260 L 38 220 L 45 180 L 55 145 L 70 115 L 90 95 L 115 78 L 145 68 L 178 62 L 210 58 L 245 55 L 278 58 L 305 68 L 325 85 L 340 105 L 352 130 L 358 158 L 362 188 L 365 218 L 360 248 L 350 278 L 335 305 L 315 328 L 290 348 L 265 365 L 240 378 L 215 388 L 190 398 L 165 408 L 140 415 L 115 420 Z";

export default function LongDistanceMap() {
  const { myLocation, herLocation } = longDistanceData;
  const W = 400;
  const H = 520;

  const her = toMapXY(herLocation.lat, herLocation.lng, W, H);
  const me = toMapXY(myLocation.lat, myLocation.lng, W, H);

  const midX = (her.x + me.x) / 2 + 30;
  const midY = (her.y + me.y) / 2;
  const routePath = `M ${her.x} ${her.y} Q ${midX} ${midY - 40} ${me.x} ${me.y}`;
  const heartPath = `M ${her.x} ${her.y} Q ${midX + 20} ${midY} ${me.x} ${me.y}`;

  return (
    <section id="long-distance" className="section-padding max-w-lg md:max-w-2xl mx-auto">
      <SectionTitle>{longDistanceData.title}</SectionTitle>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/40 border border-white/10"
      >
        {/* Map canvas */}
        <div className="relative aspect-[3/4] md:aspect-[4/5] bg-[#0a1628]">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="absolute inset-0 w-full h-full"
            aria-label={`Map from ${herLocation.city} to ${myLocation.city}`}
          >
            <defs>
              <linearGradient id="mapBg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0d2137" />
                <stop offset="50%" stopColor="#0a1a12" />
                <stop offset="100%" stopColor="#0d2137" />
              </linearGradient>
              <linearGradient id="routeGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
              <linearGradient id="heartRoute" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f472b6" />
                <stop offset="100%" stopColor="#fb7185" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="neonGlow">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <rect width={W} height={H} fill="url(#mapBg)" />

            {/* Terrain texture lines */}
            {Array.from({ length: 12 }).map((_, i) => (
              <line
                key={`grid-${i}`}
                x1={0}
                y1={(H / 11) * i}
                x2={W}
                y2={(H / 11) * i}
                stroke="#1e3a5f"
                strokeWidth={0.5}
                opacity={0.4}
              />
            ))}

            {/* India landmass */}
            <path
              d={INDIA_PATH}
              fill="#1a3d2e"
              stroke="#2d5a45"
              strokeWidth={1.5}
              opacity={0.85}
            />
            <path
              d={INDIA_PATH}
              fill="none"
              stroke="#3d7a5a"
              strokeWidth={0.5}
              opacity={0.3}
            />

            {/* Main route — glowing cyan */}
            <motion.path
              d={routePath}
              fill="none"
              stroke="url(#routeGlow)"
              strokeWidth={4}
              strokeLinecap="round"
              filter="url(#glow)"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
            />

            {/* Heart route — dashed pink */}
            <motion.path
              d={heartPath}
              fill="none"
              stroke="url(#heartRoute)"
              strokeWidth={2}
              strokeDasharray="6 5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.8 }}
              viewport={{ once: true }}
              transition={{ duration: 2.5, delay: 0.4, ease: "easeInOut" }}
            />

            {/* Neon heart at midpoint */}
            <motion.g
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2, type: "spring" }}
              style={{ transformOrigin: `${midX}px ${midY}px` }}
            >
              <circle cx={midX} cy={midY} r={28} fill="#f472b6" opacity={0.15} filter="url(#neonGlow)" />
              <circle cx={midX} cy={midY} r={18} fill="#f472b6" opacity={0.25} />
              <text x={midX} y={midY + 8} textAnchor="middle" fontSize={22}>
                ❤️
              </text>
            </motion.g>

            {/* Delhi — Shriti */}
            <g>
              <motion.circle
                cx={her.x}
                cy={her.y}
                r={14}
                fill="#ef4444"
                stroke="#fff"
                strokeWidth={2}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, type: "spring" }}
              />
              <motion.circle
                cx={her.x}
                cy={her.y}
                r={22}
                fill="none"
                stroke="#ef4444"
                strokeWidth={1.5}
                animate={{ r: [22, 32, 22], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              {/* Pin pointer */}
              <polygon
                points={`${her.x},${her.y + 14} ${her.x - 6},${her.y + 26} ${her.x + 6},${her.y + 26}`}
                fill="#ef4444"
              />
            </g>

            {/* Mumbai — Ravi */}
            <g>
              <motion.circle
                cx={me.x}
                cy={me.y}
                r={14}
                fill="#22d3ee"
                stroke="#fff"
                strokeWidth={2}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, type: "spring" }}
              />
              <motion.circle
                cx={me.x}
                cy={me.y}
                r={22}
                fill="none"
                stroke="#22d3ee"
                strokeWidth={1.5}
                animate={{ r: [22, 32, 22], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              />
            </g>
          </svg>

          {/* City labels on map */}
          <div
            className="absolute text-[10px] md:text-xs font-semibold text-white/90 pointer-events-none"
            style={{ left: `${(her.x / W) * 100}%`, top: `${((her.y + 32) / H) * 100}%`, transform: "translateX(-50%)" }}
          >
            {herLocation.label} · {herLocation.city}
          </div>
          <div
            className="absolute text-[10px] md:text-xs font-semibold text-cyan-300 pointer-events-none"
            style={{ left: `${(me.x / W) * 100}%`, top: `${((me.y + 22) / H) * 100}%`, transform: "translateX(-50%)" }}
          >
            {myLocation.label} · {myLocation.city}
          </div>

          {/* Hindi quote — top right */}
          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="absolute top-4 right-3 left-28 md:left-36 font-script text-[11px] md:text-sm text-pink-200/90 leading-snug text-right italic pointer-events-none"
          >
            {longDistanceData.hindiQuote}
          </motion.p>

          {/* Hindi quote 2 — mid left */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
            className="absolute top-[38%] left-3 max-w-[120px] md:max-w-[150px] font-script text-[10px] md:text-xs text-pink-200/80 leading-snug italic pointer-events-none"
          >
            {longDistanceData.hindiQuote2}
          </motion.p>

          {/* Polaroids */}
          {longDistanceData.polaroids.map((polaroid, i) => {
            const posClass =
              polaroid.position === "top-left"
                ? "top-3 left-3 rotate-[-6deg]"
                : "bottom-[32%] right-3 rotate-[5deg]";
            const alt = polaroid.label === "Gurugram" ? herLocation.label : myLocation.label;
            return (
              <motion.div
                key={polaroid.label}
                initial={{ opacity: 0, rotate: polaroid.position === "top-left" ? -8 : 8, y: polaroid.position === "top-left" ? -10 : 10 }}
                whileInView={{ opacity: 1, rotate: polaroid.position === "top-left" ? -6 : 5, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.15, type: "spring" }}
                className={`absolute w-[72px] md:w-[88px] bg-white p-1.5 pb-6 shadow-xl ${posClass}`}
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={polaroid.photo}
                    alt={alt}
                    fill
                    className="object-cover object-top"
                    sizes="88px"
                  />
                </div>
                <p className="absolute bottom-1.5 left-0 right-0 text-center font-script text-[9px] md:text-[10px] text-gray-600">
                  {polaroid.label}
                </p>
                <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-red-500 shadow-sm" />
              </motion.div>
            );
          })}

          {/* Google Maps style nav box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9 }}
            className="absolute bottom-[42%] left-3 bg-[#1a1a2e]/90 backdrop-blur-sm rounded-xl px-3 py-2 border border-white/10 shadow-lg max-w-[160px]"
          >
            <div className="flex items-center gap-1.5 mb-1">
              <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center">
                <span className="text-[8px] text-white font-bold">G</span>
              </div>
              <span className="text-[9px] text-white/60">Maps</span>
            </div>
            <p className="text-[11px] md:text-xs font-semibold text-white leading-tight">
              {longDistanceData.travelTime} ({longDistanceData.distance})
            </p>
            <p className="text-[9px] text-cyan-400 mt-0.5">{longDistanceData.route}</p>
          </motion.div>

          {/* Distance note — pinned paper */}
          <motion.div
            initial={{ opacity: 0, rotate: 4, x: 20 }}
            whileInView={{ opacity: 1, rotate: 2, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
            className="absolute top-[52%] right-3 w-[130px] md:w-[155px] bg-[#f5e6c8] rounded-sm px-3 py-2.5 shadow-lg rotate-[2deg]"
            style={{
              backgroundImage: "repeating-linear-gradient(transparent, transparent 18px, rgba(0,0,0,0.03) 18px, rgba(0,0,0,0.03) 19px)",
            }}
          >
            <div className="absolute -top-2 right-4 w-4 h-4 rounded-full bg-red-400/80 shadow" />
            <p className="font-display text-[11px] md:text-xs font-bold text-rose-900 leading-tight">
              {longDistanceData.distanceNote.title}
            </p>
            <p className="text-[10px] md:text-[11px] font-bold text-rose-800 mt-1">
              {longDistanceData.distanceNote.distance}
            </p>
            <p className="text-[9px] md:text-[10px] text-rose-900/80 mt-1.5 leading-snug italic">
              {longDistanceData.distanceNote.message}
            </p>
          </motion.div>

          {/* Pink sticky note */}
          <motion.div
            initial={{ opacity: 0, rotate: -6, y: 10 }}
            whileInView={{ opacity: 1, rotate: -4, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.1 }}
            className="absolute bottom-[28%] left-3 w-[110px] md:w-[125px] bg-pink-200/95 px-2.5 py-2 shadow-md rotate-[-4deg] rounded-sm"
          >
            <ul className="space-y-0.5">
              {longDistanceData.stickyNote.map((line, i) => (
                <li key={i} className="flex items-start gap-1 text-[9px] md:text-[10px] text-rose-900">
                  <span className="text-rose-500 mt-px">☐</span>
                  <span className={i === longDistanceData.stickyNote.length - 1 ? "font-semibold" : ""}>
                    {line}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Neon caption box — bottom */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-3 left-3 right-3 bg-black/70 backdrop-blur-sm border border-pink-500/60 rounded-xl px-4 py-3 shadow-[0_0_20px_rgba(244,114,182,0.3)]"
          >
            <p className="font-script text-[11px] md:text-sm text-pink-100 leading-relaxed text-center italic">
              {longDistanceData.mapCaption} ❤️
            </p>
          </motion.div>
        </div>
      </motion.div>

      <div className="mt-6 md:mt-8 text-center space-y-2 md:space-y-3 max-w-xl mx-auto">
        {longDistanceData.text.map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="font-display text-lg md:text-xl text-rose-800/90 dark:text-rose-100/90 leading-relaxed"
          >
            {line}
          </motion.p>
        ))}
      </div>
    </section>
  );
}
