import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../utils/cn'

const Tooltip = React.forwardRef(({ children, content, side = 'top', className, ...props }, ref) => {
  const [isOpen, setIsOpen] = React.useState(false)
  const [position, setPosition] = React.useState({ top: 0, left: 0 })

  const handleMouseEnter = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const tooltipRect = e.currentTarget.querySelector('[data-tooltip-content]')?.getBoundingClientRect()
    
    let top = 0
    let left = 0

    switch (side) {
      case 'top':
        top = rect.top - (tooltipRect?.height || 0) - 8
        left = rect.left + rect.width / 2 - (tooltipRect?.width || 0) / 2
        break
      case 'bottom':
        top = rect.bottom + 8
        left = rect.left + rect.width / 2 - (tooltipRect?.width || 0) / 2
        break
      case 'left':
        top = rect.top + rect.height / 2 - (tooltipRect?.height || 0) / 2
        left = rect.left - (tooltipRect?.width || 0) - 8
        break
      case 'right':
        top = rect.top + rect.height / 2 - (tooltipRect?.height || 0) / 2
        left = rect.right + 8
        break
    }

    setPosition({ top, left })
    setIsOpen(true)
  }

  const handleMouseLeave = () => {
    setIsOpen(false)
  }

  return (
    <div
      ref={ref}
      className={cn('relative inline-block', className)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {children}
      
      <AnimatePresence>
        {isOpen && (
            <motion.div
              data-tooltip-content
              className={cn(
                'absolute z-50 px-3 py-2 text-sm text-white bg-gray-900 rounded-lg shadow-lg pointer-events-none',
                side === 'top' && 'mb-2',
                side === 'bottom' && 'mt-2',
                side === 'left' && 'mr-2',
                side === 'right' && 'ml-2'
              )}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              style={{
                position: 'fixed',
                top: position.top,
                left: position.left,
              }}
            >
              {content}
              <div className="absolute w-2 h-2 bg-gray-900 rotate-45 -bottom-1 left-1/2 -translate-x-1/2" />
            </motion.div>
          )}
      </AnimatePresence>
    </div>
  )
})

Tooltip.displayName = 'Tooltip'

export { Tooltip }
