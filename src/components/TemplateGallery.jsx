import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Search, 
  Filter, 
  Grid3x3, 
  List, 
  Heart, 
  Download, 
  Eye,
  Star,
  Clock,
  Briefcase,
  GraduationCap,
  Users,
  TrendingUp,
  Sparkles
} from 'lucide-react'
import { useSlideStore } from '../stores/slideStore'

export function TemplateGallery() {
  const { addSlide } = useSlideStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState('grid')
  const [favorites, setFavorites] = useState(new Set())

  const categories = [
    { id: 'all', name: 'All Templates', icon: <Grid3x3 size={16} /> },
    { id: 'business', name: 'Business', icon: <Briefcase size={16} /> },
    { id: 'education', name: 'Education', icon: <GraduationCap size={16} /> },
    { id: 'creative', name: 'Creative', icon: <Sparkles size={16} /> },
    { id: 'marketing', name: 'Marketing', icon: <TrendingUp size={16} /> },
    { id: 'team', name: 'Team', icon: <Users size={16} /> }
  ]

  const templates = [
    // Business Templates
    {
      id: 'business-proposal',
      name: 'Business Proposal',
      category: 'business',
      description: 'Professional business proposal template',
      thumbnail: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop',
      slides: 5,
      rating: 4.8,
      downloads: 1250,
      isPro: false,
      elements: [
        {
          type: 'text',
          content: 'Business Proposal',
          x: 100,
          y: 100,
          width: 800,
          height: 80,
          fontSize: 48,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center'
        }
      ]
    },
    {
      id: 'quarterly-report',
      name: 'Quarterly Report',
      category: 'business',
      description: 'Financial quarterly report template',
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
      slides: 8,
      rating: 4.6,
      downloads: 890,
      isPro: false,
      elements: [
        {
          type: 'text',
          content: 'Q4 2023 Report',
          x: 100,
          y: 100,
          width: 800,
          height: 80,
          fontSize: 48,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center'
        }
      ]
    },
    {
      id: 'company-overview',
      name: 'Company Overview',
      category: 'business',
      description: 'Company introduction template',
      thumbnail: 'https://images.unsplash.com/photo-1454161305462-e3c39055578b?w=400&h=300&fit=crop',
      slides: 6,
      rating: 4.7,
      downloads: 2100,
      isPro: true,
      elements: [
        {
          type: 'text',
          content: 'Our Company',
          x: 100,
          y: 100,
          width: 800,
          height: 80,
          fontSize: 48,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center'
        }
      ]
    },

    // Education Templates
    {
      id: 'lesson-plan',
      name: 'Lesson Plan',
      category: 'education',
      description: 'Educational lesson plan template',
      thumbnail: 'https://images.unsplash.com/photo-1503676260768-f1800b200dff?w=400&h=300&fit=crop',
      slides: 4,
      rating: 4.9,
      downloads: 3200,
      isPro: false,
      elements: [
        {
          type: 'text',
          content: 'Lesson Plan',
          x: 100,
          y: 100,
          width: 800,
          height: 80,
          fontSize: 48,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center'
        }
      ]
    },
    {
      id: 'science-presentation',
      name: 'Science Presentation',
      category: 'education',
      description: 'Science class presentation template',
      thumbnail: 'https://images.unsplash.com/photo-1532094349684-543bc24b6f24?w=400&h=300&fit=crop',
      slides: 7,
      rating: 4.5,
      downloads: 1560,
      isPro: false,
      elements: [
        {
          type: 'text',
          content: 'Science Class',
          x: 100,
          y: 100,
          width: 800,
          height: 80,
          fontSize: 48,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center'
        }
      ]
    },

    // Creative Templates
    {
      id: 'portfolio',
      name: 'Creative Portfolio',
      category: 'creative',
      description: 'Artist portfolio template',
      thumbnail: 'https://images.unsplash.com/photo-1541961017774-6246f2f9d1d6?w=400&h=300&fit=crop',
      slides: 10,
      rating: 4.9,
      downloads: 4500,
      isPro: true,
      elements: [
        {
          type: 'text',
          content: 'My Portfolio',
          x: 100,
          y: 100,
          width: 800,
          height: 80,
          fontSize: 48,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center'
        }
      ]
    },
    {
      id: 'art-gallery',
      name: 'Art Gallery',
      category: 'creative',
      description: 'Art exhibition template',
      thumbnail: 'https://images.unsplash.com/photo-1533227268428-f9790f1ffbde?w=400&h=300&fit=crop',
      slides: 8,
      rating: 4.7,
      downloads: 2340,
      isPro: false,
      elements: [
        {
          type: 'text',
          content: 'Art Gallery',
          x: 100,
          y: 100,
          width: 800,
          height: 80,
          fontSize: 48,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center'
        }
      ]
    },

    // Marketing Templates
    {
      id: 'product-launch',
      name: 'Product Launch',
      category: 'marketing',
      description: 'Product launch presentation',
      thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop',
      slides: 6,
      rating: 4.8,
      downloads: 5600,
      isPro: true,
      elements: [
        {
          type: 'text',
          content: 'Product Launch',
          x: 100,
          y: 100,
          width: 800,
          height: 80,
          fontSize: 48,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center'
        }
      ]
    },
    {
      id: 'marketing-strategy',
      name: 'Marketing Strategy',
      category: 'marketing',
      description: 'Marketing plan template',
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
      slides: 9,
      rating: 4.6,
      downloads: 1890,
      isPro: false,
      elements: [
        {
          type: 'text',
          content: 'Marketing Strategy',
          x: 100,
          y: 100,
          width: 800,
          height: 80,
          fontSize: 48,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center'
        }
      ]
    },

    // Team Templates
    {
      id: 'team-introduction',
      name: 'Team Introduction',
      category: 'team',
      description: 'Team member introduction',
      thumbnail: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=300&fit=crop',
      slides: 5,
      rating: 4.4,
      downloads: 1230,
      isPro: false,
      elements: [
        {
          type: 'text',
          content: 'Meet Our Team',
          x: 100,
          y: 100,
          width: 800,
          height: 80,
          fontSize: 48,
          fontWeight: 'bold',
          color: '#1f2937',
          textAlign: 'center'
        }
      ]
    }
  ]

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const toggleFavorite = (templateId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(templateId)) {
        newFavorites.delete(templateId)
      } else {
        newFavorites.add(templateId)
      }
      return newFavorites
    })
  }

  const useTemplate = (template) => {
    if (template.isPro) {
      // Show pro upgrade modal
      alert('This is a Pro template. Upgrade to unlock!')
      return
    }
    
    template.elements.forEach(element => {
      addSlide('template', { elements: [element] })
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-gray-900">Template Gallery</h1>
              <span className="text-sm text-gray-500">{templates.length} templates</span>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                <input
                  type="text"
                  placeholder="Search templates..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent w-64"
                />
              </div>
              
              {/* View Mode Toggle */}
              <div className="flex items-center bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''}`}
                >
                  <Grid3x3 size={16} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : ''}`}
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 py-4 overflow-x-auto">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {category.icon}
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Templates Grid/List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredTemplates.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Search size={24} className="text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No templates found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-4'}>
            {filteredTemplates.map((template, index) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow ${
                  viewMode === 'list' ? 'flex' : ''
                }`}
              >
                {/* Template Thumbnail */}
                <div className={`relative ${viewMode === 'list' ? 'w-48 h-32' : 'h-48'} bg-gray-100`}>
                  <img
                    src={template.thumbnail}
                    alt={template.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Pro Badge */}
                  {template.isPro && (
                    <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 text-xs px-2 py-1 rounded-full font-medium">
                      PRO
                    </div>
                  )}
                  
                  {/* Favorite Button */}
                  <button
                    onClick={() => toggleFavorite(template.id)}
                    className="absolute top-2 left-2 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                  >
                    <Heart
                      size={14}
                      className={favorites.has(template.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}
                    />
                  </button>
                </div>

                {/* Template Info */}
                <div className={`p-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{template.name}</h3>
                      <p className="text-sm text-gray-500 line-clamp-2">{template.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <Star size={12} className="fill-yellow-400 text-yellow-400" />
                      <span>{template.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Download size={12} />
                      <span>{template.downloads}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Grid3x3 size={12} />
                      <span>{template.slides} slides</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => useTemplate(template)}
                      className="flex-1 bg-primary-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
                    >
                      Use Template
                    </button>
                    <button
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Eye size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
