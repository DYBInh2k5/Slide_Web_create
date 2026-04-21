import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  Grid3x3, 
  Timer,
  Users,
  Settings,
  Eye,
  EyeOff,
  Volume2,
  VolumeX
} from 'lucide-react'
import { useSlideStore } from '../stores/slideStore'
import { useHotkeys } from 'react-hotkeys-hook'

export function PresentationView() {
  const {
    slides,
    currentSlideIndex,
    setCurrentSlide,
    previousSlide,
    nextSlide,
    setMode,
    mode
  } = useSlideStore()

  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const [timerSeconds, setTimerSeconds] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [showNotes, setShowNotes] = useState(false)
  const [isMuted, setIsMuted] = useState(false)

  const currentSlide = slides[currentSlideIndex]
  const totalSlides = slides.length

  // Timer effect
  useEffect(() => {
    if (!isPaused && mode === 'present') {
      const interval = setInterval(() => {
        setTimerSeconds(prev => prev + 1)
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [isPaused, mode])

  // Auto-hide controls
  useEffect(() => {
    if (mode === 'present') {
      const timeout = setTimeout(() => {
        setShowControls(false)
      }, 3000)

      const handleMouseMove = () => {
        setShowControls(true)
        clearTimeout(timeout)
        setTimeout(() => setShowControls(false), 3000)
      }

      window.addEventListener('mousemove', handleMouseMove)
      return () => {
        window.removeEventListener('mousemove', handleMouseMove)
        clearTimeout(timeout)
      }
    }
  }, [mode])

  // Keyboard shortcuts
  useHotkeys('space', (e) => {
    e.preventDefault()
    nextSlide()
  }, [nextSlide])

  useHotkeys('arrowright', (e) => {
    e.preventDefault()
    nextSlide()
  }, [nextSlide])

  useHotkeys('arrowleft', (e) => {
    e.preventDefault()
    previousSlide()
  }, [previousSlide])

  useHotkeys('escape', (e) => {
    e.preventDefault()
    setMode('edit')
  }, [setMode])

  useHotkeys('f', (e) => {
    e.preventDefault()
    toggleFullscreen()
  }, [])

  useHotkeys('n', (e) => {
    e.preventDefault()
    setShowNotes(!showNotes)
  }, [showNotes])

  useHotkeys('m', (e) => {
    e.preventDefault()
    setIsMuted(!isMuted)
  }, [isMuted])

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  if (!currentSlide) {
    return (
      <div className="flex items-center justify-center h-screen bg-black">
        <div className="text-white text-center">
          <h2 className="text-2xl font-semibold mb-2">No slides available</h2>
          <p className="text-gray-400">Create some slides to start presenting</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-screen bg-black overflow-hidden">
      {/* Main Slide Display */}
      <div className="flex items-center justify-center h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlideIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="relative w-full h-full flex items-center justify-center p-8"
          >
            <div 
              className="bg-white rounded-2xl shadow-2xl max-w-6xl max-h-screen w-full h-full overflow-hidden"
              style={{ background: currentSlide.background || '#ffffff' }}
            >
              {/* Slide Content */}
              <div className="relative w-full h-full p-12">
                {currentSlide.elements.map((element, index) => (
                  <div
                    key={element.id}
                    className="absolute"
                    style={{
                      left: `${element.x}px`,
                      top: `${element.y}px`,
                      width: `${element.width}px`,
                      height: `${element.height}px`,
                      transform: `rotate(${element.rotation || 0}deg)`,
                      opacity: element.opacity || 1,
                      display: element.visible === false ? 'none' : 'block'
                    }}
                  >
                    {element.type === 'text' && (
                      <div
                        style={{
                          fontSize: `${element.fontSize || 16}px`,
                          fontFamily: element.fontFamily || 'Inter',
                          fontWeight: element.fontWeight || 'normal',
                          fontStyle: element.fontStyle || 'normal',
                          color: element.color || '#000000',
                          textAlign: element.textAlign || 'left',
                          lineHeight: element.lineHeight || 1.4
                        }}
                      >
                        {element.content}
                      </div>
                    )}
                    {element.type === 'shape' && (
                      <div
                        className="w-full h-full"
                        style={{
                          backgroundColor: element.fill || '#3b82f6',
                          border: `${element.strokeWidth || 2}px solid ${element.stroke || '#1e40af'}`,
                          borderRadius: element.cornerRadius || 0
                        }}
                      />
                    )}
                    {element.type === 'image' && (
                      <img
                        src={element.src}
                        alt={element.alt || 'Image'}
                        className="w-full h-full object-contain"
                      />
                    )}
                    {element.type === 'chart' && (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="text-gray-500">Chart</div>
                      </div>
                    )}
                    {element.type === 'video' && (
                      <video
                        src={element.src}
                        controls={element.controls}
                        autoPlay={element.autoplay}
                        loop={element.loop}
                        className="w-full h-full"
                        muted={isMuted}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls Overlay */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none"
          >
            {/* Navigation Controls */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-full px-6 py-3 pointer-events-auto">
              <button
                onClick={previousSlide}
                disabled={currentSlideIndex === 0}
                className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              
              <div className="flex items-center gap-3 text-white">
                <span className="text-sm font-medium">
                  {currentSlideIndex + 1} / {totalSlides}
                </span>
                <div className="w-32 h-1 bg-white/20 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-white transition-all duration-300"
                    style={{ width: `${((currentSlideIndex + 1) / totalSlides) * 100}%` }}
                  />
                </div>
              </div>
              
              <button
                onClick={nextSlide}
                disabled={currentSlideIndex === totalSlides - 1}
                className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Top Controls */}
            <div className="absolute top-8 left-8 flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-lg px-4 py-2 pointer-events-auto">
              <button
                onClick={() => setIsPaused(!isPaused)}
                className="p-2 rounded bg-white/20 hover:bg-white/30 text-white transition-colors"
              >
                <Timer size={16} />
              </button>
              <span className="text-white text-sm font-medium">
                {formatTime(timerSeconds)}
              </span>
            </div>

            <div className="absolute top-8 right-8 flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-lg px-4 py-2 pointer-events-auto">
              <button
                onClick={() => setShowNotes(!showNotes)}
                className={`p-2 rounded transition-colors ${
                  showNotes 
                    ? 'bg-white/30 text-white' 
                    : 'bg-white/20 hover:bg-white/30 text-white'
                }`}
              >
                <Eye size={16} />
              </button>
              
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-2 rounded bg-white/20 hover:bg-white/30 text-white transition-colors"
              >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
              
              <button
                onClick={toggleFullscreen}
                className="p-2 rounded bg-white/20 hover:bg-white/30 text-white transition-colors"
              >
                <Maximize2 size={16} />
              </button>
              
              <button
                onClick={() => setMode('overview')}
                className="p-2 rounded bg-white/20 hover:bg-white/30 text-white transition-colors"
              >
                <Grid3x3 size={16} />
              </button>
              
              <button
                onClick={() => setMode('edit')}
                className="p-2 rounded bg-white/20 hover:bg-white/30 text-white transition-colors"
              >
                <Settings size={16} />
              </button>
            </div>

            {/* Slide Thumbnails */}
            <div className="absolute left-8 top-1/2 transform -translate-y-1/2 flex flex-col gap-2 pointer-events-auto">
              {slides.slice(Math.max(0, currentSlideIndex - 2), currentSlideIndex + 3).map((slide, index) => {
                const actualIndex = Math.max(0, currentSlideIndex - 2) + index
                const isActive = actualIndex === currentSlideIndex
                
                return (
                  <button
                    key={slide.id}
                    onClick={() => goToSlide(actualIndex)}
                    className={`w-16 h-10 rounded border-2 transition-all ${
                      isActive 
                        ? 'border-white bg-white/20' 
                        : 'border-white/20 hover:border-white/40 bg-white/10'
                    }`}
                  >
                    <div className="w-full h-full flex items-center justify-center text-white text-xs">
                      {actualIndex + 1}
                    </div>
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notes Panel */}
      <AnimatePresence>
        {showNotes && currentSlide.notes && (
          <motion.div
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            className="absolute right-0 top-0 h-full w-80 bg-black/80 backdrop-blur-md text-white p-6 pointer-events-auto"
          >
            <h3 className="text-lg font-semibold mb-4">Notes</h3>
            <p className="text-sm text-gray-300 whitespace-pre-wrap">
              {currentSlide.notes}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
