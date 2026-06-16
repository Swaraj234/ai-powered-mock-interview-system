import { motion } from "framer-motion";

function Logo() {
  return (
    <motion.h2
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.1 }}
      className="text-4xl font-extrabold tracking-wide 
      bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 
      bg-clip-text text-transparent 
      drop-shadow-[0_0_12px_rgba(34,211,238,0.7)]
      cursor-pointer"
    >
      ⚡ Echoprep
    </motion.h2>
  );
}

export default Logo;