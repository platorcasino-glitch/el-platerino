
"use client";

import { useState } from "react";

const games = [
  ["🎲", "Dice", "Predict the number", "#a66aff"],
  ["🎡", "Roulette", "Choose your color", "#ff55aa"],
  ["🎰", "Slots", "Spin the reels", "#ffc45c"],
  ["🃏", "Blackjack", "Beat the dealer", "#43d8bd"],
  ["💎", "Mines", "Find the gems", "#59aaff"],
  ["🔮", "Plinko", "Drop your ball", "#d66cff"],
  ["♠️", "Video Poker", "Build your hand", "#e0a0ff"],
  ["📈", "Hi-Lo", "Higher or lower", "#54d8ff"]
];

export default function Home() {
  const [selected, setSelected] = useState("Dice");
  const [balance, setBalance] = useState(100);
  const [bet, setBet] = useState(5);
  const [message, setMessage] = useState("Choose your game!");

  function play() {
    if (bet <= 0 || bet > balance) {
      setMessage("Invalid bet amount!");
      return;
    }

    setBalance(old => old - bet);
    setMessage("Demo mode: Connect the secure game server to play.");
  }

  return (
    <main className="container">
      <nav>
        <div className="logo">EL <span>PLATERINO</span></div>
        <div className="wallet">🪙 {balance.toFixed(2)}</div>
      </nav>

      <section className="hero">
        <div className="tag">✦ THE ULTIMATE VIRTUAL CASINO ✦</div>
        <h1>EL PLATERINO</h1>
        <p>YOUR GAME. YOUR LUCK. YOUR LEGEND.</p>
        <button onClick={() =>
          document.getElementById("games")?.scrollIntoView({behavior:"smooth"})
        }>EXPLORE GAMES ↓</button>
      </section>

      <section className="stats">
        <div><small>YOUR BALANCE</small><strong>{balance} 🪙</strong></div>
        <div><small>HOURLY REWARD</small><strong>+10 COINS</strong></div>
        <div><small>AVAILABLE GAMES</small><strong>08 GAMES</strong></div>
      </section>

      <section id="games">
        <div className="heading">
          <div className="tag">EXPLORE THE LOBBY</div>
          <h2>Choose your game</h2>
        </div>

        <div className="games">
          {games.map(([icon, name, desc, color]) => (
            <button
              key={name}
              className={`game ${selected === name ? "active" : ""}`}
              style={{"--accent":color} as React.CSSProperties}
              onClick={() => {
                setSelected(name);
                setMessage("Selected " + name);
              }}
            >
              <span>{icon}</span>
              <strong>{name}</strong>
              <small>{desc}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="play">
        <div>
          <div className="tag">NOW PLAYING</div>
          <h2>{selected}</h2>
          <p>Virtual coins only. No real money.</p>
          <label>BET AMOUNT</label>
          <input
            type="number"
            min="1"
            value={bet}
            onChange={e => setBet(Number(e.target.value))}
          />
          <button onClick={play}>PLAY NOW →</button>
          <p>{message}</p>
        </div>
        <div className="big-icon">
          {games.find(g => g[1] === selected)?.[0]}
        </div>
      </section>

      <footer>
        EL PLATERINO © 2026 · VIRTUAL COINS ONLY
      </footer>
    </main>
  );
}
