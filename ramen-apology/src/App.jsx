import { useState } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";

import myPic from "./assets/you-and-friend.jpg";
import ramen from "./assets/pink-ramen.jpeg";
import slurpSound from "./assets/slurp.mp3";

import "./App.css";

function App() {
  const [forgiven, setForgiven] = useState(false);

  const playSound = () => {
    const audio = new Audio(slurpSound);
    audio.play();
  };

  const handleForgive = () => {
    playSound();
    setForgiven(true);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-pink-200 text-center p-4">
      {!forgiven ? (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center"
        >
          <h1 className="text-3xl font-bold text-pink-700 mb-4">
            I’m sorry 🍜
          </h1>
          <p className="text-lg text-gray-700 mb-6">
            I know text made it weird, but it wasn’t meant like that.  
            So… here’s your favorite ramen theme apology 💖
          </p>

          {/* Ramen Bowl */}
          <div className="relative w-64 h-64 flex items-center justify-center">
            <motion.img
              src={ramen}
              alt="Ramen"
              className="rounded-2xl shadow-lg w-full h-full object-cover"
              animate={{ rotate: [0, 2, -2, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
            />

            {/* Steam Animation */}
            <motion.div
              className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-20 bg-gradient-to-t from-white/40 to-transparent rounded-full"
              animate={{ y: [-10, -30, -10], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 3 }}
            />
          </div>

          <button
            onClick={handleForgive}
            className="mt-6 px-6 py-3 bg-pink-600 text-white font-semibold rounded-full shadow-lg hover:bg-pink-700 transition"
          >
            Forgive me? 🥺
          </button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <Confetti width={window.innerWidth} height={window.innerHeight} />
          <h2 className="text-3xl font-bold text-pink-700 mb-4">
            Yay! You forgave me 💖
          </h2>
          <img
            src={myPic}
            alt="Us"
            className="rounded-2xl shadow-lg w-64 h-64 object-cover"
          />
          <p className="text-lg text-gray-700 mt-4">
            Ramen + us = unbeatable combo 🍜✨
          </p>
        </motion.div>
      )}
    </div>
  );
}

export default App;
