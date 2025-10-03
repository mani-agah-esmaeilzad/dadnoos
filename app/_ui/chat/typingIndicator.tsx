import { motion } from 'framer-motion'

export function TypingIndicator() {
  const dots = [0, 0.2, 0.4]

  return (
    <div className="flex justify-center py-10">
      <div className="flex gap-1.5">
        {dots.map((delay, i) => (
          <motion.div
            key={i}
            className="size-2.5 aspect-square bg-black dark:bg-white rounded-full"
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.3, 1]
            }}
            transition={{
              duration: 0.8,
              delay,
              repeat: Infinity,
              repeatType: "loop",
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </div>
  )
}