"use client";

import React, { useState } from "react";
import Link from "next/link"; // Link is not used but kept in imports list for completeness if future navigation is added

const MAX_TIME_UNIT = 500;

// --- THEME CONFIGURATION (Updated to match portfolio theme) ---
const BACKGROUND_COLOR = "bg-[#132A39]"; // Deep Teal/Cyan from portfolio
const CARD_BG_COLOR = "bg-[#173244]";   // Slightly lighter card background (Dark Teal)
const ACCENT_RED_CLASS = "text-[#E73C58]"; // Vibrant Red/Pink (Primary Accent)
const HOVER_RED_BG = "hover:bg-[#F07388]"; // Hover state for primary button
const ACCENT_CYAN_CLASS = "text-cyan-400"; // Cyan/Teal (Simulator Secondary Accent - Kept for contrast)
const FOOTER_NAME = "LENJOHN OPALONG"; // Updated Name

// Interfaces remain the same for type safety
interface Process {
  pid: string;
  arrival: number | "";
  burst: number | "";
}

interface ProcessResult extends Omit<Process, "arrival" | "burst"> {
  arrival: number;
  burst: number;
  completion: number;
  waiting: number;
  turnaround: number;
  remaining?: number;
}

const DEFAULT_PROCESS_DATA: Omit<Process, "pid"> = { arrival: "", burst: "" };

const getInitialProcesses = () => [
  { pid: "P1", ...DEFAULT_PROCESS_DATA },
  { pid: "P2", ...DEFAULT_PROCESS_DATA },
  { pid: "P3", ...DEFAULT_PROCESS_DATA },
  { pid: "P4", ...DEFAULT_PROCESS_DATA },
  { pid: "P5", ...DEFAULT_PROCESS_DATA },
];

// --- FCFS Logic (remains unchanged) ---
function fcfs(processes: { pid: string; arrival: number; burst: number }[]) {
  const procs = processes
    .map((p) => ({ ...p }))
    .sort((a, b) => a.arrival - b.arrival || a.pid.localeCompare(b.pid));

  const done: ProcessResult[] = [];
  let time = 0;
  const timeline: (string | "IDLE")[] = [];

  for (const current of procs) {
    let startTime = time;

    // 1. Check for IDLE time
    if (current.arrival > time) {
      const idleDuration = current.arrival - time;
      for (let i = 0; i < idleDuration; i++) {
        timeline.push("IDLE");
      }
      startTime = current.arrival;
    }

    // 2. Process Execution
    const completionTime = startTime + current.burst;
    for (let i = 0; i < current.burst; i++) {
      timeline.push(current.pid);
    }

    // 3. Update time and record results
    time = completionTime;

    done.push({
      ...current,
      completion: completionTime,
      turnaround: completionTime - current.arrival,
      waiting: completionTime - current.arrival - current.burst,
    });
  }

  // Compress the timeline: remove consecutive duplicates
  const compressedTimeline = timeline.reduce(
    (acc: (string | "IDLE")[], current) => {
      if (acc.length === 0 || acc[acc.length - 1] !== current) {
        acc.push(current);
      }
      return acc;
    },
    []
  );

  return { timeline: compressedTimeline, results: done };
}

export default function FCFSSimulator() {
  const [processes, setProcesses] = useState<Process[]>(getInitialProcesses());
  const [results, setResults] = useState<ProcessResult[] | null>(null);
  const [timeline, setTimeline] = useState<(string | "IDLE")[] | null>(null);
  const [error, setError] = useState("");

  const updateField = (i: number, field: keyof Process, value: string) => {
    const updated = [...processes];
    setError("");

    if (field === "pid") {
      updated[i].pid = value;
    } else {
      // Ensure only non-negative integers are entered
      if (!/^\d*$/.test(value)) return;
      updated[i][field] = value === "" ? "" : parseInt(value);
    }

    setProcesses(updated);
  };

  const addProcess = () => {
    setProcesses([
      ...processes,
      { pid: `P${processes.length + 1}`, arrival: "", burst: "" },
    ]);
    setResults(null);
    setTimeline(null);
  };

  const removeProcess = (i: number) => {
    const copy = [...processes];
    copy.splice(i, 1);

    const renumbered = copy.map((p, index) => ({ ...p, pid: `P${index + 1}` }));
    setProcesses(renumbered);
    setResults(null);
    setTimeline(null);
    setError("");
  };

  const resetProcesses = () => {
    setProcesses(getInitialProcesses());
    setResults(null);
    setTimeline(null);
    setError("");
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    i: number,
    field: "arrival" | "burst"
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();

      const nextPidIndex = i + 2;
      const nextId = `${field}-P${nextPidIndex}`;
      const nextElement = document.getElementById(nextId);

      if (nextElement) {
        nextElement.focus();
      } else if (i === processes.length - 1) {
        document.getElementById("add-process-button")?.focus();
      }
    }
  };

  const simulate = () => {
    setError("");
    setResults(null);
    setTimeline(null);

    const validProcesses: { pid: string; arrival: number; burst: number }[] =
      [];

    for (const p of processes) {
      if (!p.pid.trim()) {
        return setError("PID cannot be empty for any process.");
      }

      if (p.arrival === "" && p.burst === "") {
        continue;
      }

      if (p.arrival === "" || p.burst === "") {
        return setError(
          `Process ${p.pid}: Arrival Time and Burst Time must both be filled.`
        );
      }

      const arrival = Number(p.arrival);
      const burst = Number(p.burst);

      if (isNaN(arrival) || isNaN(burst)) {
        return setError(
          `Process ${p.pid}: Arrival Time and Burst Time must be valid numbers.`
        );
      }

      if (arrival < 0 || burst <= 0) {
        return setError(
          `Process ${p.pid}: Arrival Time must be ≥ 0 and Burst Time must be ≥ 1.`
        );
      }
      if (arrival > MAX_TIME_UNIT || burst > MAX_TIME_UNIT) {
        return setError(
          `Process ${p.pid}: Value too large. Times must be ≤ ${MAX_TIME_UNIT}.`
        );
      }

      validProcesses.push({ pid: p.pid, arrival, burst });
    }

    if (validProcesses.length === 0) {
      return setError("Please define at least one process.");
    }

    const out = fcfs(validProcesses);

    setResults(out.results.sort((a, b) => a.pid.localeCompare(b.pid)));
    setTimeline(out.timeline);
  };

  let avgW = 0,
    avgT = 0;

  if (results && results.length > 0) {
    avgW = results.reduce((a, b) => a + b.waiting, 0) / results.length;
    avgT = results.reduce((a, b) => a + b.turnaround, 0) / results.length;
  }

  return (
    // Updated: Use theme BACKGROUND_COLOR
    <main className={`min-h-screen text-white font-sans p-4 md:p-8 ${BACKGROUND_COLOR}`}>
      
      {/* Header/Title Section */}
      <div className="flex items-center border-b border-gray-700 pb-3 mb-8">
        {/* Updated: Use theme color for title */}
        <h1 className={`text-3xl font-extrabold text-center md:text-left ${ACCENT_RED_CLASS}`}>
          FCFS Scheduling Simulator
        </h1>
      </div>
      <hr className="border-gray-700 my-4" />

      <section className="max-w-4xl mx-auto">
        
        {/* Input Parameters Section */}
        {/* Updated: Use theme CARD_BG_COLOR and ACCENT_RED_CLASS for border/shadow */}
        <div className={`mb-8 p-6 border border-[#E73C58]/30 ${CARD_BG_COLOR} shadow-xl rounded-lg`}>
          <h2 className="text-2xl font-bold mb-4">⚙️ Input Parameters</h2>

          <div className="mb-4 pb-4 border-b border-gray-700">
            {/* Updated: Use theme ACCENT_RED_CLASS */}
            <p className={`text-sm font-semibold ${ACCENT_RED_CLASS}`}>
              Algorithm: First Come, First Served (FCFS)
            </p>
            <p className="text-xs text-gray-400">
              Max Time Unit: {MAX_TIME_UNIT}. FCFS is inherently non-preemptive.
            </p>
          </div>

          {error && (
            <div className="border border-red-500 bg-red-900/50 p-3 mb-4 rounded">
              <p className="text-red-400 font-bold">🚨 {error}</p>
            </div>
          )}

          {/* Process Input Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-gray-700/50">
                  <th className="p-3 border border-gray-600 w-[25%] min-w-[70px]">
                    P
                  </th>
                  <th className="p-3 border border-gray-600 w-[25%]">
                    Arrival Time (ms)
                  </th>
                  <th className="p-3 border border-gray-600 w-[25%]">
                    Burst Time (ms)
                  </th>
                  <th className="p-3 border border-gray-600 w-[25%]">Action</th>
                </tr>
              </thead>

              <tbody>
                {processes.map((p, i) => (
                  <tr key={i} className={`bg-transparent hover:${CARD_BG_COLOR}/70 transition-colors`}>
                    {/* PID */}
                    <td className="p-2 border border-gray-700 text-center min-w-[70px]">
                      <input
                        value={p.pid}
                        readOnly
                        // Updated: Use theme colors
                        className={`w-full text-center border border-gray-600 p-2 font-mono 
                           focus:border-[#E73C58] ${CARD_BG_COLOR} text-white cursor-not-allowed rounded-md outline-none`}
                        placeholder={`P${i + 1}`}
                      />
                    </td>

                    {/* Arrival Time */}
                    <td className="p-2 border border-gray-700 text-center">
                      <input
                        type="text"
                        id={`arrival-${p.pid}`}
                        value={p.arrival}
                        onChange={(e) =>
                          updateField(i, "arrival", e.target.value)
                        }
                        onKeyDown={(e) => handleKeyDown(e, i, "arrival")}
                        // Updated: Use theme colors for input
                        className={`w-full text-center border border-gray-600 p-2 font-mono focus:border-[#E73C58] ${BACKGROUND_COLOR} text-white rounded-md outline-none`}
                        placeholder="e.g., 0"
                        maxLength={MAX_TIME_UNIT.toString().length}
                      />
                    </td>

                    {/* Burst Time */}
                    <td className="p-2 border border-gray-700 text-center">
                      <input
                        type="text"
                        id={`burst-${p.pid}`}
                        value={p.burst}
                        onChange={(e) => updateField(i, "burst", e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, i, "burst")}
                        // Updated: Use theme colors for input
                        className={`w-full text-center border border-gray-600 p-2 font-mono focus:border-[#E73C58] ${BACKGROUND_COLOR} text-white rounded-md outline-none`}
                        placeholder="e.g., 5"
                        maxLength={MAX_TIME_UNIT.toString().length}
                      />
                    </td>

                    {/* Action */}
                    <td className="p-2 border border-gray-700 text-center">
                      <button
                        onClick={() => removeProcess(i)}
                        className="bg-red-600 hover:bg-red-700 text-white text-xs py-2 px-3 rounded-md transition duration-150 shadow-lg"
                      >
                        Remove X
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <button
              onClick={simulate}
              // Updated: Use theme ACCENT_RED_CLASS for primary action button
              className={`bg-[#E73C58] ${HOVER_RED_BG} text-white font-bold w-full sm:w-auto py-3 px-8 rounded-full shadow-lg transition duration-150`}
            >
              🚀 SIMULATE FCFS
            </button>

            <div className="flex space-x-4 w-full sm:w-auto justify-end">
              <button
                id="add-process-button"
                onClick={addProcess}
                // Updated: Use CARD_BG_COLOR for secondary button
                className={`${CARD_BG_COLOR} hover:bg-gray-700 text-white py-2 px-4 rounded-md shadow-md transition duration-150`}
              >
                + Add Process
              </button>
              <button
                onClick={resetProcesses}
                // Updated: Use gray scale that fits better with the dark theme
                className="bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-md shadow-md transition duration-150"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        {results && (
          <div className="mt-8">
            <SimulationOutput
              results={results}
              timeline={timeline}
              avgW={avgW}
              avgT={avgT}
              ACCENT_RED_CLASS={ACCENT_RED_CLASS} // Pass through accents
              ACCENT_CYAN_CLASS={ACCENT_CYAN_CLASS}
              BACKGROUND_COLOR={BACKGROUND_COLOR}
              CARD_BG_COLOR={CARD_BG_COLOR}
            />
          </div>
        )}
      </section>
      
      {/* Footer */}
      <footer className="border-t border-gray-700 pt-4 mt-12 text-center text-sm text-gray-500">
        <p>
          &copy; {new Date().getFullYear()} **{FOOTER_NAME}**. All rights
          reserved.
        </p>
        <p>A First-Come, First-Served (FCFS) CPU Scheduling Simulator.</p>
      </footer>
    </main>
  );
}

// Separate component for Simulation Output to keep the main component cleaner
interface OutputProps {
  results: ProcessResult[];
  timeline: (string | "IDLE")[] | null;
  avgW: number;
  avgT: number;
  ACCENT_RED_CLASS: string;
  ACCENT_CYAN_CLASS: string;
  BACKGROUND_COLOR: string;
  CARD_BG_COLOR: string;
}

function SimulationOutput({ results, timeline, avgW, avgT, ACCENT_RED_CLASS, ACCENT_CYAN_CLASS, BACKGROUND_COLOR, CARD_BG_COLOR }: OutputProps) {
  return (
    // Updated: Use theme CARD_BG_COLOR and accent border
    <section className={`p-6 border border-[#E73C58]/30 ${CARD_BG_COLOR} shadow-xl rounded-lg`}>
      <div className="flex items-center border-b border-gray-700 pb-3 mb-6">
        {/* Updated: Use ACCENT_RED_CLASS */}
        <h2 className={`text-2xl font-bold ${ACCENT_RED_CLASS}`}>📊 Simulation Output</h2>
      </div>

      {/* Gantt Chart/Timeline */}
      {timeline && (
        <>
          <h3 className="text-lg font-semibold mb-2 text-white">
            Gantt Chart (Timeline)
          </h3>
          {/* Updated: Use theme BACKGROUND_COLOR and border-gray-600 */}
          <div className={`p-3 mb-6 ${BACKGROUND_COLOR} text-green-400 rounded-lg font-mono overflow-x-auto text-sm whitespace-nowrap border border-gray-600`}>
            
            

[Image of FCFS Scheduling Gantt Chart]


            <div className="mt-2 text-white flex flex-row">
                {timeline.map((item, index) => {
                    // Define colors for processes
                    const isIdle = item === "IDLE";
                    // Color mapping for PIDs (using a defined set of colors)
                    const bgColor = isIdle 
                        ? "bg-gray-600" 
                        : (item === "P1" ? "bg-blue-600" : item === "P2" ? "bg-green-600" : item === "P3" ? "bg-purple-600" : item === "P4" ? "bg-yellow-600" : item === "P5" ? "bg-red-600" : "bg-teal-600");
                    
                    // Simple visual block representation:
                    return (
                        <span key={index} className={`inline-block ${bgColor} text-white px-2 py-1 mx-0.5 rounded-sm text-xs`}>
                            {item}
                        </span>
                    );
                })}
            </div>
            <p className="mt-4 text-gray-400 italic">Sequence: {timeline.join(" → ")}</p>
          </div>
        </>
      )}
      <hr className="border-gray-700 my-6" />

      {/* Process Metrics Table */}
      <h3 className="text-lg font-semibold mb-2 text-white">
        Process Metrics
      </h3>

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse border border-gray-700 rounded-md overflow-hidden">
          <thead>
            <tr className="bg-gray-700/50">
              <th className="p-3 border border-gray-600">P</th>
              <th className="p-3 border border-gray-600">Arrival</th>
              <th className="p-3 border border-gray-600">Burst</th>
              <th className="p-3 border border-gray-600">Completion</th>
              {/* Updated: Use theme ACCENT_RED_CLASS for Turnaround column header */}
              <th className="p-3 border border-gray-600 bg-[#E73C58] text-white">
                Turnaround
              </th>
              {/* Updated: Use ACCENT_CYAN_CLASS for Waiting column header (using cyan-600 background) */}
              <th className="p-3 border border-gray-600 bg-cyan-600 text-gray-900">
                Waiting
              </th>
            </tr>
          </thead>

          <tbody>
            {results.map((p) => (
              <tr key={p.pid} className={`${CARD_BG_COLOR} hover:bg-gray-700/70 transition-colors`}>
                <td className="p-2 border border-gray-700 text-center font-bold">
                  {p.pid}
                </td>
                <td className="p-2 border border-gray-700 text-center text-gray-300">
                  {p.arrival}
                </td>
                <td className="p-2 border border-gray-700 text-center text-gray-300">
                  {p.burst}
                </td>
                <td className="p-2 border border-gray-700 text-center text-gray-300">
                  {p.completion}
                </td>
                {/* Updated: Use theme ACCENT_RED_CLASS for Turnaround data background/color */}
                <td className="p-2 border border-gray-700 text-center bg-[#E73C58]/40 text-[#F07388] font-semibold">
                  {Math.round(p.turnaround)}
                </td>
                {/* Updated: Use ACCENT_CYAN_CLASS for Waiting data background/color */}
                <td className="p-2 border border-gray-700 text-center bg-cyan-900/40 text-cyan-300 font-semibold">
                  {Math.round(p.waiting)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 p-4 border border-gray-600 bg-gray-700/50 rounded-md flex flex-col sm:flex-row justify-around text-lg font-bold space-y-2 sm:space-y-0">
        <p className="text-gray-300">
          Avg Waiting Time:{" "}
          {/* Updated: Use ACCENT_CYAN_CLASS for Avg Waiting */}
          <span className={ACCENT_CYAN_CLASS}>{avgW.toFixed(2)} ms</span>
        </p>
        <p className="text-gray-300">
          Avg Turnaround Time:{" "}
          {/* Updated: Use theme ACCENT_RED_CLASS for Avg Turnaround */}
          <span className={ACCENT_RED_CLASS}>{avgT.toFixed(2)} ms</span>
        </p>
      </div>
    </section>
  );
}