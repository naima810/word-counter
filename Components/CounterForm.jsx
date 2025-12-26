'use client'
import React, { useState } from "react";

export default function CounterForm() {
  const [text, setText] = useState("");
  const [words, setWords] = useState(0);
  const [characters, setCharacters] = useState(0);
  const [lines, setLines] = useState(0);
  const [paragraphs, setParagraphs] = useState(0);

  const baseBtn =
  "w-full py-2 px-4 rounded font-semibold transition-all duration-150 " +
  "focus:outline-none focus:ring-2 focus:ring-blue-500 " +
  "disabled:opacity-40 disabled:cursor-not-allowed";

  const primaryBtn =
  "bg-slate-700 text-slate-200 hover:bg-slate-600 active:bg-slate-500";

  const utilityBtn =
  "bg-slate-700 text-slate-200 hover:bg-emerald-600 active:bg-emerald-700";

  const dangerBtn =
  "bg-red-700 text-white hover:bg-red-600 active:bg-red-800";


  const handleTextChange = (value) => {
    setText(value);
    setWords(value.trim() ? value.trim().split(/\s+/).length : 0);
    setCharacters(value.length);
    setLines(value.split("\n").length);
    setParagraphs(value.split(/\n\s*\n/).filter(p => p.trim()).length);
  };

  const transformText = (type) => {
    let newText = text;
    if (type === "uppercase") newText = text.toUpperCase();
    if (type === "lowercase") newText = text.toLowerCase();
    if (type === "capitalize") newText = text.replace(/\b\w/g, (c) => c.toUpperCase());
    if (type === "removespaces") newText = text.replace(/\s+/g, " ");
    if (type === "trim") newText = text.trim();
    setText(newText);
    handleTextChange(newText);
  };

  const copyText = () => navigator.clipboard.writeText(text);
  const clearText = () => {
    setText("");
    handleTextChange("");
  };

  return (
    <div className="flex w-full md:w-6/10 flex-col md:flex-row gap-6 p-6 rounded-lg shadow-lg border border-gray-600 bg-slate-800">
      {/* Buttons */}
      <div className="flex flex-col gap-4 md:w-40">
        <button onClick={() => transformText("uppercase")} className={`${baseBtn} ${primaryBtn}`}>Uppercase</button>
        <button onClick={() => transformText("lowercase")} className={`${baseBtn} ${primaryBtn}`}>Lowercase</button>
        <button onClick={() => transformText("capitalize")} className={`${baseBtn} ${primaryBtn}`}>Capitalize</button>
        <button onClick={() => transformText("removespaces")} className={`${baseBtn} ${primaryBtn}`}>Remove Spaces</button>
        <button onClick={() => transformText("trim")} className={`${baseBtn} ${primaryBtn}`}>Trim</button>
        <button onClick={copyText} className={`${baseBtn} ${utilityBtn}`}>Copy</button>
        <button onClick={clearText} className={`${baseBtn} ${dangerBtn}`}>Clear</button>
      </div>

      {/* Counter & Textarea */}
      <div className="flex-1 flex flex-col gap-4 bg-slate-700 rounded-lg shadow-md p-4">
        {/* Stats */}
        <div className="grid grid-cols-4 text-white font-medium text-center border-b border-gray-500 pb-2">
          <div className="border-r border-gray-500">
            <p className="text-xl font-bold">{words}</p>
            <span className="text-sm text-slate-300">Words</span>
          </div>
          <div className="border-r border-gray-500">
            <p className="text-xl font-bold">{characters}</p>
            <span className="text-sm text-slate-300">Characters</span>
          </div>
          <div className="border-r border-gray-500">
            <p className="text-xl font-bold">{lines}</p>
          <span className="text-sm text-slate-300">Lines</span>
          </div>
          <div>
            <p className="text-xl font-bold">{paragraphs}</p>
          <span className="text-sm text-slate-300">Paragraphs</span>
          </div>
        </div>

        {/* Textarea */}
        <textarea
          value={text}
          onChange={(e) => handleTextChange(e.target.value)}
          placeholder="Type or paste your text here..."
          className="w-full p-3 border border-gray-500 rounded bg-slate-600 text-white min-h-[350px] resize-none"
        />
      </div>
    </div>
  );
}
