import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const Progress = React.forwardRef(({ className, value, max = 100, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'relative h-4 w-full overflow-hidden rounded-full bg-gray-200',
      className
    )}
    {...props}
  >
    <motion.div
      className="h-full bg-primary-600 transition-all duration-300 ease-out"
      initial={{ width: 0 }}
      animate={{ width: `${(value / max) * 100}%` }}
    />
  </div>
))

Progress.displayName = 'Progress'

export { Progress }
