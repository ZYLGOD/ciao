import React, { useState, useEffect, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

// === DATA WITH MULTIPLE PARAMETERS ===
const characters = [
  { name: "Squitta", age: "19-22", server: "CDP", relationship: ["Taken"], gender: ["Fluid"], mainGame: ["League"], occupation: ["Student"] },
  { name: "Bidone", age: "19-22", server: "Ricky Fries", relationship: ["Taken"], gender: ["Male"], mainGame: ["League"], occupation: ["Unemployed"] },
  { name: "Toast", age: "14-18", server: "Sunshine", relationship: ["Taken"], gender: ["Female"], mainGame: ["League"], occupation: ["Student"] },
  { name: "Ioana", age: "19-22", server: "AutismoCraft", relationship: ["Taken"], gender: ["Female"], mainGame: ["TFT", "League"], occupation: ["Employed"] },
  { name: "Miso Soup", age: "19-22", server: "AutismoCraft", relationship: ["Single"], gender: ["Female"], mainGame: ["League"], occupation: ["Student"] },
  { name: "Zanark", age: "19-22", server: "AutismoCraft", relationship: ["Unclear"], gender: ["Male"], mainGame: ["League"], occupation: ["Student"] },
  { name: "Damiano", age: "19-22", server: "Sunshine", relationship: ["Unclear"], gender: ["Male"], mainGame: ["League"], occupation: ["Employed"] },
  { name: "Frederikus", age: "19-22", server: "Ricky Fries", relationship: ["Taken"], gender: ["Male"], mainGame: ["League", "TFT"], occupation: ["Student"] },
  { name: "Onipzy", age: "14-18", server: "Ricky Fries", relationship: ["Taken"], gender: ["Male"], mainGame: ["League"], occupation: ["Student"] },
  { name: "Kebab mlml", age: "22+", server: "CDP", relationship: ["Single"], gender: ["Male"], mainGame: ["Valorant"], occupation: ["Student"] },
  { name: "PokeEle", age: "19-22", server: "Misc", relationship: ["Single"], gender: ["Female"], mainGame: ["Valorant"], occupation: ["Student"] },
  { name: "Francyz", age: "22+", server: "CDP", relationship: ["Single"], gender: ["Male"], mainGame: ["League", "Valorant"], occupation: ["Student"] },
  { name: "Cristian", age: "14-18", server: "Sunshine", relationship: ["Single"], gender: ["Male"], mainGame: ["Valorant"], occupation: ["Student"] },
  { name: "Fabian", age: "19-22", server: "Sunshine", relationship: ["Taken"], gender: ["Male"], mainGame: ["League"], occupation: ["Employed", "Student"] },
  { name: "erGunt", age: "19-22", server: "Misc", relationship: ["Unclear"], gender: ["Male"], mainGame: ["League"], occupation: ["Employed"] },
  { name: "Gung", age: "22+", server: "CDP", relationship: ["Taken"], gender: ["Male"], mainGame: ["League"], occupation: ["Employed"] },
  { name: "Nicola", age: "19-22", server: "Sunshine", relationship: ["Single"], gender: ["Male"], mainGame: ["League"], occupation: ["Employed", "Student"] },
  { name: "Teo", age: "14-18", server: "Ricky Fries", relationship: ["Single"], gender: ["Male"], mainGame: ["League"], occupation: ["Student"] },
  { name: "K10", age: "22+", server: "CDP", relationship: ["Single"], gender: ["Male"], mainGame: ["League", "Valorant"], occupation: ["Employed"] },
  { name: "Karma", age: "22+", server: "Sunshine", relationship: ["Single"], gender: ["Male"], mainGame: ["League"], occupation: ["Employed"] },
  { name: "Helix", age: "14-18", server: "Misc", relationship: ["Single"], gender: ["Female"], mainGame: ["Valorant"], occupation: ["Student"] },
  { name: "Lezio", age: "14-18", server: "Sunshine", relationship: ["Single"], gender: ["Male"], mainGame: ["League"], occupation: ["Student"] },
  { name: "Roach", age: "19-22", server: "Misc", relationship: ["Single"], gender: ["Male"], mainGame: ["League"], occupation: ["Student"] },
  { name: "Nynje", age: "14-18", server: "Sunshine", relationship: ["Unclear"], gender: ["Female"], mainGame: ["Valorant"], occupation: ["Student"] },
  { name: "Mariano", age: "19-22", server: "Sunshine", relationship: ["Single"], gender: ["Male"], mainGame: ["League"], occupation: ["Unemployed", "Student"] },
  { name: "Viola", age: "14-18", server: "CDP", relationship: ["Unclear"], gender: ["Female"], mainGame: ["League", "Valorant"], occupation: ["Student"] },
  { name: "Franco Pane", age: "22+", server: "Ricky Fries", relationship: ["Single"], gender: ["Male"], mainGame: ["League"], occupation: ["Unemployed"] },
  { name: "Silenziong", age: "19-22", server: "AutismoCraft", relationship: ["Single"], gender: ["Male"], mainGame: ["League"], occupation: ["Unemployed"] },
  { name: "Asa Mitaka", age: "19-22", server: "Sunshine", relationship: ["Single"], gender: ["Fluid"], mainGame: ["League"], occupation: ["Unemployed"] },
  { name: "Izumi", age: "19-22", server: "Sunshine", relationship: ["Single"], gender: ["Male"], mainGame: ["TFT"], occupation: ["Student"] },
  { name: "Kento", age: "19-22", server: "AutismoCraft", relationship: ["Single"], gender: ["Male"], mainGame: ["League"], occupation: ["Employed"] },
  { name: "Ciro Napoli", age: "19-22", server: "CDP", relationship: ["Single"], gender: ["Male"], mainGame: ["League"], occupation: ["Student"] },
  { name: "MARIWAMBA", age: "22+", server: "CDP", relationship: ["Single"], gender: ["Male"], mainGame: ["League"], occupation: ["Unemployed"] },
  { name: "Tommaso", age: "19-22", server: "AutismoCraft", relationship: ["Taken"], gender: ["Male"], mainGame: ["League"], occupation: ["Employed"] },
  { name: "Vittoria", age: "14-18", server: "Ricky Fries", relationship: ["Unclear"], gender: ["Female"], mainGame: ["League"], occupation: ["Student"] },
];

// UI helper for parameter pill with color logic (green, red, yellow)
function ParamPill({ label, values, secretValues }) {
  const hasAll = secretValues.every(v => values.includes(v));
  const hasSome = values.some(v => secretValues.includes(v));

  let color = "bg-red-100 border-red-300";
  if (hasAll && values.length === secretValues.length) color = "bg-green-100 border-green-300";
  else if (hasSome) color = "bg-yellow-100 border-yellow-300";

  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 border rounded-xl text-sm font-medium ${color}`}>
      <span className="opacity-70">{label}:</span>
      <span className="font-semibold">{values.join(", ") || "-"}</span>
    </span>
  );
}

export default function MangadleClone() {
  const [secret, setSecret] = useState(null);
  const [guess, setGuess] = useState("");
  const [history, setHistory] = useState([]);
  const [gameOver, setGameOver] = useState(false);

  // daily index based on date
  const getDailyCharacter = () => {
    const today = Math.floor(Date.now() / (1000 * 60 * 60 * 24)); // days since epoch
    const index = today % characters.length;
    return characters[index];
  };

  useEffect(() => {
    const dailyChar = getDailyCharacter();
    setSecret(dailyChar);

    const lastPlayed = localStorage.getItem("lastPlayedDay");
    const today = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
    if (lastPlayed && parseInt(lastPlayed) === today) {
      setGameOver(true);
    }
  }, []);

  const options = useMemo(() => characters.map(c => c.name), []);

  const handleGuess = () => {
    if (!guess || !secret) return;
    const chosen = characters.find(c => c.name.toLowerCase() === guess.trim().toLowerCase());
    if (!chosen) return;

    const feedback = { name: chosen.name, data: chosen, isWin: chosen.name === secret.name };
    setHistory(prev => [...prev, feedback]);

    if (feedback.isWin) {
      const today = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
      localStorage.setItem("lastPlayedDay", today.toString());
      setGameOver(true);
    }
    setGuess("");
  };

  return (
    <div className="flex flex-col items-center p-6 gap-4">
      <h1 className="text-3xl font-bold">Mangadle Clone</h1>
      <p className="text-gray-500">Daily mode: everyone plays the same character each day. You only get one per 24h!</p>

      {!gameOver ? (
        <div className="flex flex-wrap gap-2 items-center">
          <input
            className="border p-2 rounded-xl"
            list="charlist"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Enter character name"
          />
          <datalist id="charlist">
            {options.map((n) => (
              <option key={n} value={n} />
            ))}
          </datalist>
          <Button onClick={handleGuess}>Guess</Button>
        </div>
      ) : (
        <div className="flex gap-2 items-center">
          <p className="text-green-600 font-bold">🎉 Game over! The secret was {secret?.name}. Come back tomorrow for a new one.</p>
        </div>
      )}

      <div className="grid gap-2 mt-4 w-full max-w-2xl">
        {history.map((h, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="p-3 shadow-md">
              <CardContent className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-lg">{h.name}</span>
                  {h.isWin && <span className="text-green-600 font-semibold">Correct!</span>}
                </div>
                <div className="flex flex-wrap gap-2">
                  <ParamPill label="Age" values={[h.data.age]} secretValues={[secret.age]} />
                  <ParamPill label="Server" values={[h.data.server]} secretValues={[secret.server]} />
                  <ParamPill label="Relationship" values={h.data.relationship} secretValues={secret.relationship} />
                  <ParamPill label="Gender" values={h.data.gender} secretValues={secret.gender} />
                  <ParamPill label="Main Game" values={h.data.mainGame} secretValues={secret.mainGame} />
                  <ParamPill label="Occupation" values={h.data.occupation} secretValues={secret.occupation} />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
