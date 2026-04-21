import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Play, 
  Save, 
  Download, 
  Share2, 
  Users, 
  Settings,
  Moon,
  Sun,
  Maximize2,
  Undo,
  Redo,
  Sparkles,
  Zap
} from 'lucide-react'
import { useSlideStore } from '../stores/slideStore'
import { useHotkeys } from 'react-hotkeys-hook'
import { Button } from './ui/Button'
import { Avatar, AvatarFallback } from './ui/Avatar'
import { Badge } from './ui/Badge'
import { Tooltip } from './ui/Tooltip'
import { Separator } from './ui/Separator'

export function Header() {
  const navigate = useNavigate()
  const {
    mode,
    setMode,
    undo,
    redo,
    saveToHistory,
    historyIndex,
    history,
    theme,
    setTheme,
    collaborators,
    isCollaborating
  } = useSlideStore()

  const canUndo = historyIndex > 0
  const canRedo = historyIndex < history.length - 1

  // Keyboard shortcuts
  useHotkeys('cmd+z, ctrl+z', (e) => {
    e.preventDefault()
    if (canUndo) undo()
  }, [canUndo])

  useHotkeys('cmd+shift+z, ctrl+shift+z', (e) => {
    e.preventDefault()
    if (canRedo) redo()
  }, [canRedo])

  useHotkeys('cmd+s, ctrl+s', (e) => {
    e.preventDefault()
    saveToHistory()
  })

  useHotkeys('f5', (e) => {
    e.preventDefault()
    setMode(mode === 'present' ? 'edit' : 'present')
  }, [mode])

  const handleSave = () => {
    saveToHistory()
    // Show save notification
  }

  const handleExport = () => {
    // Open export modal
    console.log('Export presentation')
  }

  const handleShare = () => {
    // Open share modal
    console.log('Share presentation')
  }

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
  }

  return (
    <motion.header 
      className="h-16 bg-white/80 backdrop-blur-lg border-b border-gray-200/50 flex items-center justify-between px-6 z-50"
      initial={{ y: -20 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Left Section - Logo and Navigation */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <motion.div 
            className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-xl flex items-center justify-center shadow-lg"
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <Sparkles size={20} className="text-white" />
          </motion.div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              Slide Master Pro
            </h1>
            <p className="text-xs text-gray-500">Professional Slide Editor</p>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center bg-gray-100/80 backdrop-blur rounded-xl p-1">
          <Tooltip content="Edit Mode">
            <button
              onClick={() => setMode('edit')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                mode === 'edit'
                  ? 'bg-white text-primary-600 shadow-md'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
              }`}
            >
              Edit
            </button>
          </Tooltip>
          
          <Tooltip content="Present Mode">
            <button
              onClick={() => setMode('present')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                mode === 'present'
                  ? 'bg-white text-primary-600 shadow-md'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
              }`}
            >
              Present
            </button>
          </Tooltip>
          
          <Tooltip content="Overview">
            <button
              onClick={() => setMode('overview')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                mode === 'overview'
                  ? 'bg-white text-primary-600 shadow-md'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
              }`}
            >
              Overview
            </button>
          </Tooltip>
        </div>

        {/* Collaboration Status */}
        <AnimatePresence>
          {isCollaborating && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex items-center gap-2"
            >
              <div className="flex -space-x-2">
                {collaborators.slice(0, 3).map((user, index) => (
                  <Avatar
                    key={user.userId}
                    src={user.avatar}
                    size="sm"
                    className="ring-2 ring-white border border-gray-200"
                  >
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              {collaborators.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{collaborators.length - 3}
                </Badge>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Center Section - Actions */}
      <div className="flex items-center gap-3">
        {/* Undo/Redo */}
        <div className="flex items-center bg-gray-100/80 backdrop-blur rounded-xl p-1">
          <Tooltip content="Undo">
            <Button
              variant="ghost"
              size="sm"
              onClick={undo}
              disabled={!canUndo}
              className="p-2 disabled:opacity-50"
            >
              <Undo size={16} />
            </Button>
          </Tooltip>
          <Tooltip content="Redo">
            <Button
              variant="ghost"
              size="sm"
              onClick={redo}
              disabled={!canRedo}
              className="p-2 disabled:opacity-50"
            >
              <Redo size={16} />
            </Button>
          </Tooltip>
        </div>

        <Separator orientation="vertical" className="h-6" />

        {/* Save */}
        <Tooltip content="Save (Ctrl+S)">
          <Button
            onClick={handleSave}
            size="sm"
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white"
          >
            <Save size={16} />
            <span className="hidden sm:inline">Save</span>
          </Button>
        </Tooltip>

        {/* Export */}
        <Tooltip content="Export">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            className="flex items-center gap-2"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Export</span>
          </Button>
        </Tooltip>

        {/* Share */}
        <Tooltip content="Share">
          <Button
            variant="outline"
            size="sm"
            onClick={handleShare}
            className="flex items-center gap-2"
          >
            <Share2 size={16} />
            <span className="hidden sm:inline">Share</span>
          </Button>
        </Tooltip>
      </div>

      {/* Right Section - Tools */}
      <div className="flex items-center gap-2">
        {/* Collaboration */}
        <Tooltip content="Start Collaboration">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/collaborate/new')}
            className="p-2"
          >
            <Users size={16} />
          </Button>
        </Tooltip>

        {/* Theme Toggle */}
        <Tooltip content="Toggle Theme">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleTheme}
            className="p-2"
          >
            <AnimatePresence mode="wait">
              {theme === 'dark' ? (
                <Moon size={16} />
              ) : (
                <Sun size={16} />
              )}
            </AnimatePresence>
          </Button>
        </Tooltip>

        {/* Fullscreen */}
        <Tooltip content="Toggle Fullscreen">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleFullscreen}
            className="p-2"
          >
            <Maximize2 size={16} />
          </Button>
        </Tooltip>

        {/* Settings */}
        <Tooltip content="Settings">
          <Button
            variant="outline"
            size="sm"
            className="p-2"
          >
            <Settings size={16} />
          </Button>
        </Tooltip>

        {/* Zap indicator for pro features */}
        <Tooltip content="Pro Features">
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              className="p-2 text-yellow-600 border-yellow-300"
            >
              <Zap size={16} />
            </Button>
            <motion.div
              className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </Tooltip>
      </div>
    </motion.header>
  )
}
