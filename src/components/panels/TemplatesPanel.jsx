import React from 'react'
import { motion } from 'framer-motion'
import { 
  Layout, 
  Sparkles, 
  Briefcase, 
  GraduationCap, 
  Target,
  Heart,
  Zap,
  TrendingUp,
  Users
} from 'lucide-react'
import { useSlideStore } from '../../stores/slideStore'

export function TemplatesPanel() {
  const { addSlide } = useSlideStore()

  const templates = [
    {
      id: 'title',
      name: 'Title Slide',
      icon: <Layout size={20} />,
      description: 'Perfect for presentation start',
      color: 'bg-blue-500',
      elements: [
        {
          type: 'text',
          content: 'Your Title Here',
          x: 100,
          y: 100,
          width: 800,
          height: 120,
          fontSize: 64,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center'
        },
        {
          type: 'text',
          content: 'Subtitle or tagline',
          x: 100,
          y: 250,
          width: 800,
          height: 60,
          fontSize: 24,
          fontWeight: 'normal',
          color: '#6b7280',
          textAlign: 'center'
        }
      ]
    },
    {
      id: 'content',
      name: 'Content Slide',
      icon: <Briefcase size={20} />,
      description: 'For detailed information',
      color: 'bg-green-500',
      elements: [
        {
          type: 'text',
          content: 'Content Title',
          x: 100,
          y: 80,
          width: 800,
          height: 80,
          fontSize: 48,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center'
        },
        {
          type: 'text',
          content: 'Your content goes here. You can add bullet points, paragraphs, or any other text elements to convey your message effectively.',
          x: 100,
          y: 200,
          width: 800,
          height: 200,
          fontSize: 20,
          fontWeight: 'normal',
          color: '#4b5563',
          textAlign: 'left'
        }
      ]
    },
    {
      id: 'two-column',
      name: 'Two Column',
      icon: <Users size={20} />,
      description: 'Side-by-side comparison',
      color: 'bg-purple-500',
      elements: [
        {
          type: 'text',
          content: 'Left Column',
          x: 50,
          y: 100,
          width: 400,
          height: 60,
          fontSize: 32,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center'
        },
        {
          type: 'text',
          content: 'Left content goes here',
          x: 50,
          y: 200,
          width: 400,
          height: 150,
          fontSize: 18,
          fontWeight: 'normal',
          color: '#4b5563',
          textAlign: 'left'
        },
        {
          type: 'text',
          content: 'Right Column',
          x: 550,
          y: 100,
          width: 400,
          height: 60,
          fontSize: 32,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center'
        },
        {
          type: 'text',
          content: 'Right content goes here',
          x: 550,
          y: 200,
          width: 400,
          height: 150,
          fontSize: 18,
          fontWeight: 'normal',
          color: '#4b5563',
          textAlign: 'left'
        }
      ]
    },
    {
      id: 'image-focus',
      name: 'Image Focus',
      icon: <Heart size={20} />,
      description: 'Highlight visuals',
      color: 'bg-red-500',
      elements: [
        {
          type: 'text',
          content: 'Visual Title',
          x: 100,
          y: 80,
          width: 800,
          height: 60,
          fontSize: 36,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center'
        },
        {
          type: 'shape',
          shapeType: 'rectangle',
          x: 300,
          y: 200,
          width: 400,
          height: 250,
          fill: '#e5e7eb',
          stroke: '#9ca3af',
          strokeWidth: 2
        },
        {
          type: 'text',
          content: 'Image caption or description',
          x: 100,
          y: 480,
          width: 800,
          height: 40,
          fontSize: 16,
          fontWeight: 'normal',
          color: '#6b7280',
          textAlign: 'center'
        }
      ]
    },
    {
      id: 'business',
      name: 'Business',
      icon: <TrendingUp size={20} />,
      description: 'Professional presentations',
      color: 'bg-indigo-500',
      elements: [
        {
          type: 'text',
          content: 'Business Strategy',
          x: 100,
          y: 80,
          width: 800,
          height: 80,
          fontSize: 48,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center'
        },
        {
          type: 'text',
          content: 'Key Points:\n\n1. Market Analysis\n2. Growth Strategy\n3. Implementation Plan\n4. Expected Results',
          x: 100,
          y: 200,
          width: 800,
          height: 250,
          fontSize: 20,
          fontWeight: 'normal',
          color: '#4b5563',
          textAlign: 'left'
        }
      ]
    },
    {
      id: 'education',
      name: 'Education',
      icon: <GraduationCap size={20} />,
      description: 'Learning and training',
      color: 'bg-yellow-500',
      elements: [
        {
          type: 'text',
          content: 'Lesson Title',
          x: 100,
          y: 80,
          width: 800,
          height: 60,
          fontSize: 36,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center'
        },
        {
          type: 'text',
          content: 'Learning Objectives:\n\nBy the end of this lesson, students will be able to:\n\n- Understand key concepts\n- Apply practical skills\n- Analyze real-world examples',
          x: 100,
          y: 180,
          width: 800,
          height: 200,
          fontSize: 18,
          fontWeight: 'normal',
          color: '#4b5563',
          textAlign: 'left'
        }
      ]
    },
    {
      id: 'creative',
      name: 'Creative',
      icon: <Sparkles size={20} />,
      description: 'Artistic and visual',
      color: 'bg-pink-500',
      elements: [
        {
          type: 'shape',
          shapeType: 'circle',
          x: 400,
          y: 200,
          width: 200,
          height: 200,
          fill: '#fbbf24',
          stroke: '#f59e0b',
          strokeWidth: 4
        },
        {
          type: 'text',
          content: 'Creative Ideas',
          x: 100,
          y: 450,
          width: 800,
          height: 60,
          fontSize: 40,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center'
        },
        {
          type: 'text',
          content: 'Think outside the box',
          x: 100,
          y: 520,
          width: 800,
          height: 40,
          fontSize: 20,
          fontWeight: 'italic',
          color: '#6b7280',
          textAlign: 'center'
        }
      ]
    },
    {
      id: 'minimal',
      name: 'Minimal',
      icon: <Zap size={20} />,
      description: 'Clean and simple',
      color: 'bg-gray-500',
      elements: [
        {
          type: 'text',
          content: 'Less is More',
          x: 100,
          y: 250,
          width: 800,
          height: 80,
          fontSize: 56,
          fontWeight: '300',
          color: '#1f2937',
          textAlign: 'center'
        },
        {
          type: 'text',
          content: 'Clean, simple, effective',
          x: 100,
          y: 350,
          width: 800,
          height: 40,
          fontSize: 18,
          fontWeight: 'normal',
          color: '#9ca3af',
          textAlign: 'center'
        }
      ]
    }
  ]

  const handleTemplateClick = (template) => {
    addSlide(template)
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        {templates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => handleTemplateClick(template)}
            className="template-card group"
          >
            <div className="p-4">
              {/* Template Icon */}
              <div className={`w-12 h-12 ${template.color} rounded-lg flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform`}>
                {template.icon}
              </div>
              
              {/* Template Info */}
              <div>
                <h4 className="font-semibold text-gray-900 text-sm mb-1">
                  {template.name}
                </h4>
                <p className="text-xs text-gray-500 line-clamp-2">
                  {template.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Custom Template Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: templates.length * 0.05 }}
        onClick={() => addSlide()}
        className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all group"
      >
        <div className="flex flex-col items-center gap-2">
          <Layout size={20} className="text-gray-400 group-hover:text-primary-500" />
          <span className="text-sm text-gray-600 group-hover:text-primary-600">
            Blank Slide
          </span>
        </div>
      </motion.button>
    </div>
  )
}
