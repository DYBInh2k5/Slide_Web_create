import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const Avatar = React.forwardRef(({ className, src, alt, fallback, size = 'md', ...props }, ref) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  }

  const [imageError, setImageError] = React.useState(false)
  const [imageLoaded, setImageLoaded] = React.useState(false)

  React.useEffect(() => {
    setImageError(false)
    setImageLoaded(false)
  }, [src])

  const handleImageLoad = () => {
    setImageLoaded(true)
  }

  const handleImageError = () => {
    setImageError(true)
  }

  return (
    <motion.div
      ref={ref}
      className={cn(
        'relative rounded-full overflow-hidden bg-gray-100',
        sizeClasses[size],
        className
      )}
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      {...props}
    >
      {src && !imageError ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          onLoad={handleImageLoad}
          onError={handleImageError}
          style={{ opacity: imageLoaded ? 1 : 0 }}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-400 to-primary-600 text-white">
          <span className="text-sm font-medium">
            {fallback ? fallback.charAt(0).toUpperCase() : 'U'}
          </span>
        </div>
      )}
      
      {/* Loading indicator */}
      {src && !imageLoaded && !imageError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="w-4 h-4 border-2 border-gray-300 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </motion.div>
  )
})

Avatar.displayName = 'Avatar'

const AvatarFallback = React.forwardRef(({ className, delayMs = 600, ...props }, ref) => (
  <motion.div
    ref={ref}
    className={cn(
      'flex h-full w-full items-center justify-center rounded-full bg-gray-100 text-gray-600',
      className
    )}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: delayMs / 1000 }}
    {...props}
  />
))

AvatarFallback.displayName = 'AvatarFallback'

export { Avatar, AvatarFallback }
