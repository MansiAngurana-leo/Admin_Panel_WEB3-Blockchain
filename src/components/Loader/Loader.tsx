import React from "react";
import { motion } from "framer-motion";
import "./Loader.css";

const Loader: React.FC = () => {
  return (
    <div className="loader-container">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="loader-center"
      >
        <div className="loader-orbs">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="orb"
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 2 + i * 0.3,
                ease: "linear",
              }}
              style={{ transformOrigin: "50% 100px" }}
            />
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="loader-text"
        >
          Loading your crypto world...
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Loader;
