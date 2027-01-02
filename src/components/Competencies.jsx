import { HARDWARE_BENCH_PROJECTS } from '../data/portfolioData';
import { EdgeGlowFrame } from './MotionPrimitives';

const BENCH_ACCENTS = {
  mocap: '#10b981',
  hid: '#f59e0b',
  waterblock: '#38bdf8',
  gis: '#60a5fa'
};

const APPLIED_ENGINE_LEDGER = [
  {
    domain: 'Unreal Engine 5 Gameplay & Maths',
    accent: '#22d3ee',
    items: [
      {
        skill: '360° Polar Cross-Section Gravity & Spline Banking',
        where: 'Built for Rastacats (92% First-Class) to maintain wheel traction across vertical walls and inverted cylindrical ceiling loops.'
      },
      {
        skill: '37-State Hierarchical Finite State Machine (HFSM)',
        where: 'Built for my State Machine Showcase to govern movement, ledge-mantling, and environment transitions.'
      },
      {
        skill: 'Hierarchical Instanced Mesh (HISM) Object Pooling',
        where: 'Built for Rastacats Remastered to recycle thousands of spline pipe segments with deterministic zero-GC frame times.'
      }
    ]
  },
  {
    domain: 'HLSL Shaders & Technical Art',
    accent: '#38bdf8',
    items: [
      {
        skill: 'Anisotropic Kuwahara Watercolour Filter (HLSL)',
        where: 'Written in HLSL/Material nodes for REM to flatten interior noise into directional brushstrokes while keeping sharp silhouettes.'
      },
      {
        skill: 'Curved-World WPO Vertex Deformation & Tangent Decals',
        where: 'Built in Rastacats Remastered to bend straight meshes on the GPU and project surface decals along cylindrical curvature.'
      },
      {
        skill: 'RenderDoc Capture Extraction & 23.999203° Matrix Calibration',
        where: 'Executed in Daydream Believer to extract geometry, pack 2,377 modular texture maps in Blender, and lock campus alignment.'
      }
    ]
  },
  {
    domain: 'VR Physics, AI & Networking',
    accent: '#f43f5e',
    items: [
      {
        skill: 'OpenXR Wheelchair Tank Locomotion & Acoustic AI',
        where: 'Engineered for Delirium VR with coupled grip-torque locomotion, spring-loaded doors, and frustum-locked enemy states.'
      },
      {
        skill: 'Photon Engine Authoritative Multiplayer & Random Walker Gen',
        where: 'Built in Unity C# for Rand.io, synchronising real-time arena matches over procedurally validated tile maps.'
      },
      {
        skill: 'Frustum-Culled Non-Euclidean Corridor Swapping',
        where: 'Designed for Chanceway and shipped in C++ for Fetch Decode Execute to reconfigure corridors outside the player view frustum.'
      }
    ]
  }
];

function BenchTelemetryVisual({ type }) {
  if (type === 'mocap') {
    return (
      <div className="h-44 w-full bg-[#070b0f] border-b border-emerald-500/20 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono text-emerald-300/85">
          <span>UDP 127.0.0.1:9001 · 30 Hz</span>
          <span>Quaternion fusion</span>
        </div>
        <svg viewBox="0 0 420 90" className="w-full h-24">
          <rect x="8" y="20" width="84" height="50" rx="6" fill="#0d1512" stroke="#10b981" strokeOpacity="0.6" />
          <text x="50" y="43" textAnchor="middle" fill="#a7f3d0" fontSize="9" fontFamily="monospace">KINECT v2</text>
          <text x="50" y="56" textAnchor="middle" fill="#64748b" fontSize="7" fontFamily="monospace">IR 25-JOINT</text>

          <rect x="114" y="20" width="84" height="50" rx="6" fill="#0c1520" stroke="#38bdf8" strokeOpacity="0.6" />
          <text x="156" y="43" textAnchor="middle" fill="#bae6fd" fontSize="9" fontFamily="monospace">PSVR MOVE</text>
          <text x="156" y="56" textAnchor="middle" fill="#64748b" fontSize="7" fontFamily="monospace">6DOF IMU QUAT</text>

          <path d="M92 45 L114 45 M198 45 L220 45 M308 45 L330 45" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" />

          <rect x="220" y="16" width="88" height="58" rx="6" fill="#17140d" stroke="#f59e0b" strokeOpacity="0.65" />
          <text x="264" y="42" textAnchor="middle" fill="#fde68a" fontSize="9" fontFamily="monospace">PYTHON OSC</text>
          <text x="264" y="55" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="monospace">SLERP FILTER</text>

          <rect x="330" y="20" width="82" height="50" rx="6" fill="#0c1322" stroke="#38bdf8" strokeOpacity="0.7" />
          <text x="371" y="43" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="monospace">UE5 RIG</text>
          <text x="371" y="56" textAnchor="middle" fill="#38bdf8" fontSize="7" fontFamily="monospace">LIVELINK</text>
        </svg>
        <div className="flex items-center justify-between text-[10px] font-mono text-[#848e9f]">
          <span>Gimbal lock resolved</span>
          <span>Occlusion recovery &lt;16ms</span>
        </div>
      </div>
    );
  }

  if (type === 'hid') {
    return (
      <div className="h-44 w-full bg-[#090806] border-b border-amber-500/20 p-4 flex flex-col justify-between font-mono text-[10px]">
        <div className="flex items-center justify-between text-amber-300/85">
          <span>Wireshark USBPcap interrupt out</span>
          <span>64-byte payload</span>
        </div>
        <div className="space-y-1.5 bg-[#12100c] border border-amber-500/15 rounded-md p-2.5 text-[10px] leading-snug">
          <div className="flex justify-between text-[#848e9f]">
            <span>0x00</span>
            <span className="text-sky-300">A1 03 00 FF 1B 40 00 80</span>
            <span className="text-emerald-400">HEADER_SYNC</span>
          </div>
          <div className="flex justify-between text-[#848e9f]">
            <span>0x08</span>
            <span className="text-amber-300">2C 7A E4 00 10 00 64 00</span>
            <span className="text-amber-300">LED_PWM_CH1</span>
          </div>
          <div className="flex justify-between text-[#848e9f]">
            <span>0x10</span>
            <span className="text-rose-300">0F 44 12 00 9A 00 00 55</span>
            <span className="text-slate-300">PSU_LCD_DATA</span>
          </div>
        </div>
        <div className="flex items-center justify-between text-[#848e9f]">
          <span>VID:PID matched</span>
          <span>Open-source SignalRGB plugin</span>
        </div>
      </div>
    );
  }

  if (type === 'waterblock') {
    return (
      <div className="h-44 w-full bg-[#060c12] border-b border-sky-500/20 p-4 flex flex-col justify-between font-mono text-[10px]">
        <div className="flex items-center justify-between text-sky-300/85">
          <span>HydroScreen XC7 · direct USB HID</span>
          <span>Custom loop</span>
        </div>
        <div className="grid grid-cols-3 gap-3 items-center py-1">
          <div className="space-y-1">
            <div className="text-[#848e9f] text-[9px]">Hardware</div>
            <div className="text-xs font-semibold text-white">R9 5950X</div>
            <div className="text-xs font-semibold text-sky-300">RTX 4070</div>
          </div>
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-full border-2 border-sky-400/60 bg-[#0b1522] flex flex-col items-center justify-center shadow-[0_0_24px_rgba(56,189,248,0.2)]">
              <span className="text-lg font-bold text-white leading-none">29.4°</span>
              <span className="text-[8px] text-sky-300 mt-1">COOLANT</span>
            </div>
          </div>
          <div className="text-right space-y-1">
            <div className="text-[#848e9f] text-[9px]">Daemon</div>
            <div className="text-xs font-semibold text-white">C# / .NET</div>
            <div className="text-[10px] text-emerald-300">Zero bloat</div>
          </div>
        </div>
        <div className="flex items-center justify-between text-[#848e9f]">
          <span>Inline thermistor poll</span>
          <span>Direct frame write</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h-44 w-full bg-[#070b13] border-b border-blue-500/20 p-4 flex flex-col justify-between font-mono text-[10px]">
      <div className="flex items-center justify-between text-blue-300/85">
        <span>TfL Planner &amp; Project Realspeak</span>
        <span>Graph &amp; voice</span>
      </div>
      <svg viewBox="0 0 420 90" className="w-full h-24">
        <path d="M35 65 L120 35 L215 55 L310 22 L385 45" fill="none" stroke="#1e293b" strokeWidth="2.5" />
        <path d="M35 65 L120 35 L215 55 L310 22" fill="none" stroke="#60a5fa" strokeWidth="2.5" />
        {[
          { x: 35, y: 65, label: 'ZONE 3', c: '#38bdf8' },
          { x: 120, y: 35, label: 'INTERCHANGE', c: '#f59e0b' },
          { x: 215, y: 55, label: 'DIJKSTRA', c: '#10b981' },
          { x: 310, y: 22, label: 'ZONE 1', c: '#38bdf8' },
          { x: 385, y: 45, label: 'CSV', c: '#94a3b8' }
        ].map((n) => (
          <g key={n.label}>
            <circle cx={n.x} cy={n.y} r="5.5" fill="#090d16" stroke={n.c} strokeWidth="2" />
            <text x={n.x} y={n.y + 16} textAnchor="middle" fill="#cbd5e1" fontSize="8" fontFamily="monospace">{n.label}</text>
          </g>
        ))}
      </svg>
      <div className="flex items-center justify-between text-[#848e9f]">
        <span>Client-side CSV parser</span>
        <span>UE5 AI NPC visemes (2023)</span>
      </div>
    </div>
  );
}

export default function Competencies() {
  return (
    <section
      id="toolkit"
      className="py-20 sm:py-24 bg-workbench-surface border-t border-emerald-500/20"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono text-emerald-400 mb-2">
            Hardware &amp; custom tooling
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-['Space_Grotesk',sans-serif] leading-tight">
            Custom pipelines built outside the engine
          </h2>
          <p className="text-[#b4bcc8] text-sm sm:text-base mt-3 leading-relaxed">
            When stock hardware tools do not exist or waste resources, I write replacements directly: a Kinect v2 + PSVR Move Python OSC mocap bridge for UE5 LiveLink, Wireshark-decoded USB HID drivers in JavaScript and C#, and graph-routing web utilities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
          {HARDWARE_BENCH_PROJECTS.map((bench) => {
            const accent = BENCH_ACCENTS[bench.visualType] || '#38bdf8';
            return (
              <EdgeGlowFrame
                key={bench.id}
                accentColor={accent}
                className="rounded-xl bg-[#0d1118] border border-white/[0.1] overflow-hidden transition-colors"
              >
                <article className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <BenchTelemetryVisual type={bench.visualType} />

                    <div className="p-6 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-mono font-semibold" style={{ color: accent }}>
                          {bench.tag}
                        </span>

                        <div className="flex items-center gap-2 text-xs">
                          {bench.links?.github && (
                            <a
                              href={bench.links.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1 rounded-md bg-amber-950/40 hover:bg-amber-900/50 text-amber-200 border border-amber-500/35 text-[11px] font-medium transition-colors"
                            >
                              Source
                            </a>
                          )}
                          {bench.links?.demo && (
                            <a
                              href={bench.links.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1 rounded-md bg-emerald-950/50 hover:bg-emerald-900/60 text-emerald-200 border border-emerald-500/40 text-[11px] font-medium transition-colors"
                            >
                              Live tool
                            </a>
                          )}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white font-['Space_Grotesk',sans-serif] leading-snug">
                          {bench.title}
                        </h3>
                        <p className="text-xs font-mono text-[#848e9f] mt-1">
                          {bench.subtitle}
                        </p>
                      </div>

                      <div className="space-y-3 text-xs sm:text-sm leading-relaxed text-[#b4bcc8]">
                        <p>
                          <span className="text-white font-medium">Problem: </span>
                          {bench.problem}
                        </p>
                        <p>
                          <span className="text-white font-medium">Solution: </span>
                          {bench.tinkeringSolution}
                        </p>
                      </div>

                      <ul className="space-y-1.5 pt-1">
                        {bench.proofPoints.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5 text-xs text-[#b4bcc8] leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: accent }} />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 py-3.5 border-t border-white/[0.08] text-[11px] font-mono text-[#848e9f]">
                    {bench.pipeline.join(' → ')}
                  </div>
                </article>
              </EdgeGlowFrame>
            );
          })}
        </div>

        {/* Applied Systems Index */}
        <div className="pt-10 border-t border-white/[0.09]">
          <div className="mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white font-['Space_Grotesk',sans-serif]">
              Applied systems index
            </h3>
            <p className="text-sm text-[#848e9f] mt-1">
              Every engine skill mapped to a specific build above.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {APPLIED_ENGINE_LEDGER.map((col) => (
              <div key={col.domain} className="space-y-4">
                <h4
                  className="text-xs font-mono uppercase tracking-wider pb-2.5 border-b border-white/[0.09]"
                  style={{ color: col.accent }}
                >
                  {col.domain}
                </h4>
                <div className="space-y-4">
                  {col.items.map((entry) => (
                    <div key={entry.skill}>
                      <div className="text-sm font-semibold text-white">{entry.skill}</div>
                      <p className="text-xs text-[#b4bcc8] leading-relaxed mt-1">{entry.where}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
