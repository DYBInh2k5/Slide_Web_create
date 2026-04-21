import React from 'react'
import { motion } from 'framer-motion'
import { 
  Palette, 
  Sun, 
  Moon, 
  Briefcase, 
  GraduationCap, 
  Heart,
  Zap,
  Mountain,
  Cloud
} from 'lucide-react'
import { useSlideStore } from '../../stores/slideStore'

export function ThemePanel() {
  const { theme, setTheme, updateSlide, currentSlideIndex, slides } = useSlideStore()

  const themes = [
    {
      id: 'default',
      name: 'Default',
      icon: <Palette size={20} />,
      description: 'Clean and professional',
      preview: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        textColor: '#ffffff',
        accentColor: '#fbbf24'
      }
    },
    {
      id: 'dark',
      name: 'Dark Mode',
      icon: <Moon size={20} />,
      description: 'Easy on the eyes',
      preview: {
        background: 'linear-gradient(135deg, #1a202c 0%, #2d3748 100%)',
        textColor: '#f7fafc',
        accentColor: '#4299e1'
      }
    },
    {
      id: 'business',
      name: 'Business',
      icon: <Briefcase size={20} />,
      description: 'Corporate presentations',
      preview: {
        background: 'linear-gradient(135deg, #2b6cb0 0%, #2c5282 100%)',
        textColor: '#ffffff',
        accentColor: '#63b3ed'
      }
    },
    {
      id: 'education',
      name: 'Education',
      icon: <GraduationCap size={20} />,
      description: 'Learning focused',
      preview: {
        background: 'linear-gradient(135deg, #ed8936 0%, #dd6b20 100%)',
        textColor: '#ffffff',
        accentColor: '#f6ad55'
      }
    },
    {
      id: 'creative',
      name: 'Creative',
      icon: <Heart size={20} />,
      description: 'Artistic and vibrant',
      preview: {
        background: 'linear-gradient(135deg, #ed64a6 0%, #d53f8c 100%)',
        textColor: '#ffffff',
        accentColor: '#f687b3'
      }
    },
    {
      id: 'minimal',
      name: 'Minimal',
      icon: <Cloud size={20} />,
      description: 'Simple and clean',
      preview: {
        background: 'linear-gradient(135deg, #f7fafc 0%, #e2e8f0 100%)',
        textColor: '#2d3748',
        accentColor: '#4299e1'
      }
    },
    {
      id: 'nature',
      name: 'Nature',
      icon: <Mountain size={20} />,
      description: 'Organic and fresh',
      preview: {
        background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
        textColor: '#ffffff',
        accentColor: '#68d391'
      }
    },
    {
      id: 'tech',
      name: 'Tech',
      icon: <Zap size={20} />,
      description: 'Modern and digital',
      preview: {
        background: 'linear-gradient(135deg, #805ad5 0%, #6b46c1 100%)',
        textColor: '#ffffff',
        accentColor: '#b794f4'
      }
    }
  ]

  const handleThemeChange = (selectedTheme) => {
    setTheme(selectedTheme.id)
    
    // Apply theme to current slide
    const currentSlide = slides[currentSlideIndex]
    if (currentSlide) {
      const themeColors = getThemeColors(selectedTheme.id)
      updateSlide(currentSlide.id, {
        background: themeColors.background,
        theme: selectedTheme.id
      })
    }
  }

  const getThemeColors = (themeId) => {
    const theme = themes.find(t => t.id === themeId)
    if (!theme) return { background: '#ffffff' }
    
    // Extract background from gradient or use solid color
    const bgMatch = theme.preview.background.match(/#[a-fA-F0-9]{6}/)
    return {
      background: bgMatch ? bgMatch[0] : '#ffffff'
    }
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        {themes.map((themeOption, index) => (
          <motion.div
            key={themeOption.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => handleThemeChange(themeOption)}
            className={`template-card group cursor-pointer ${
              theme === themeOption.id ? 'ring-2 ring-primary-500' : ''
            }`}
          >
            <div className="p-3">
              {/* Theme Preview */}
              <div 
                className="w-full h-16 rounded-lg mb-3 relative overflow-hidden group-hover:scale-105 transition-transform"
                style={{ background: themeOption.preview.background }}
              >
                <div 
                  className="absolute top-2 left-2 w-8 h-1 rounded-full"
                  style={{ backgroundColor: themeOption.preview.accentColor }}
                />
                <div 
                  className="absolute bottom-2 right-2 w-6 h-6 rounded-full opacity-80"
                  style={{ backgroundColor: themeOption.preview.textColor }}
                />
              </div>
              
              {/* Theme Info */}
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 flex items-center justify-center text-gray-600">
                  {themeOption.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-900 text-xs truncate">
                    {themeOption.name}
                  </h4>
                  <p className="text-xs text-gray-500 truncate">
                    {themeOption.description}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Custom Theme Options */}
      <div className="border-t border-gray-200 pt-3">
        <h4 className="text-sm font-semibold text-gray-900 mb-2">Custom Colors</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <label className="text-xs text-gray-600 w-16">Background:</label>
            <input
              type="color"
              className="w-8 h-8 rounded cursor-pointer"
              defaultValue="#ffffff"
              onChange={(e) => {
                const currentSlide = slides[currentSlideIndex]
                if (currentSlide) {
                  updateSlide(currentSlide.id, { background: e.target.value })
                }
              }}
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs text-gray-600 w-16">Accent:</label>
            <input
              type="color"
              className="w-8 h-8 rounded cursor-pointer"
              defaultValue="#3b82f6"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
