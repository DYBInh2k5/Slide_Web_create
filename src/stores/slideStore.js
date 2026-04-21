import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid'

export const useSlideStore = create(
  subscribeWithSelector((set, get) => ({
    // Presentation state
    slides: [],
    currentSlideIndex: 0,
    mode: 'edit', // edit, present, overview
    theme: 'default',
    
    // Canvas state
    canvas: {
      width: 1920,
      height: 1080,
      zoom: 1,
      panX: 0,
      panY: 0,
      showGrid: true,
      snapToGrid: true,
      gridSize: 20
    },
    
    // Selection state
    selectedElements: [],
    clipboard: null,
    
    // UI state
    sidebarOpen: true,
    propertiesOpen: true,
    layersOpen: true,
    templatesOpen: false,
    
    // History for undo/redo
    history: [],
    historyIndex: -1,
    maxHistorySize: 50,
    
    // Collaboration
    collaborators: [],
    roomId: null,
    isCollaborating: false,
    
    // Actions
    setSlides: (slides) => set({ slides }),
    
    addSlide: (template = null) => {
      const newSlide = {
        id: uuidv4(),
        name: `Slide ${get().slides.length + 1}`,
        background: '#ffffff',
        elements: template ? template.elements : [],
        transitions: {
          type: 'fade',
          duration: 0.5,
          easing: 'ease-in-out'
        },
        notes: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      
      set((state) => ({
        slides: [...state.slides, newSlide],
        currentSlideIndex: state.slides.length
      }))
      
      get().saveToHistory()
    },
    
    updateSlide: (slideId, updates) => {
      set((state) => ({
        slides: state.slides.map(slide => 
          slide.id === slideId 
            ? { ...slide, ...updates, updatedAt: new Date().toISOString() }
            : slide
        )
      }))
      get().saveToHistory()
    },
    
    deleteSlide: (slideId) => {
      const state = get()
      const slideIndex = state.slides.findIndex(s => s.id === slideId)
      
      if (state.slides.length > 1) {
        set((prevState) => ({
          slides: prevState.slides.filter(s => s.id !== slideId),
          currentSlideIndex: slideIndex >= prevState.slides.length - 1 
            ? prevState.slides.length - 2 
            : (slideIndex === prevState.currentSlideIndex ? slideIndex : prevState.currentSlideIndex)
        }))
        get().saveToHistory()
      }
    },
    
    duplicateSlide: (slideId) => {
      const slide = get().slides.find(s => s.id === slideId)
      if (slide) {
        const newSlide = {
          ...slide,
          id: uuidv4(),
          name: `${slide.name} (Copy)`,
          elements: slide.elements.map(el => ({
            ...el,
            id: uuidv4()
          })),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
        
        const slideIndex = get().slides.findIndex(s => s.id === slideId)
        set((state) => ({
          slides: [
            ...state.slides.slice(0, slideIndex + 1),
            newSlide,
            ...state.slides.slice(slideIndex + 1)
          ],
          currentSlideIndex: slideIndex + 1
        }))
        get().saveToHistory()
      }
    },
    
    setCurrentSlide: (index) => {
      set({ currentSlideIndex: index })
    },
    
    addElement: (elementType, props = {}) => {
      const state = get()
      const currentSlide = state.slides[state.currentSlideIndex]
      
      if (!currentSlide) return
      
      const newElement = {
        id: uuidv4(),
        type: elementType,
        x: props.x || 100,
        y: props.y || 100,
        width: props.width || 200,
        height: props.height || 100,
        rotation: 0,
        opacity: 1,
        locked: false,
        visible: true,
        zIndex: currentSlide.elements.length,
        ...getDefaultElementProps(elementType),
        ...props
      }
      
      get().updateSlide(currentSlide.id, {
        elements: [...currentSlide.elements, newElement]
      })
    },
    
    updateElement: (elementId, updates) => {
      const state = get()
      const currentSlide = state.slides[state.currentSlideIndex]
      
      if (!currentSlide) return
      
      get().updateSlide(currentSlide.id, {
        elements: currentSlide.elements.map(el =>
          el.id === elementId ? { ...el, ...updates } : el
        )
      })
    },
    
    deleteElement: (elementId) => {
      const state = get()
      const currentSlide = state.slides[state.currentSlideIndex]
      
      if (!currentSlide) return
      
      get().updateSlide(currentSlide.id, {
        elements: currentSlide.elements.filter(el => el.id !== elementId)
      })
      
      // Remove from selection if selected
      set((prevState) => ({
        selectedElements: prevState.selectedElements.filter(id => id !== elementId)
      }))
    },
    
    duplicateElement: (elementId) => {
      const state = get()
      const currentSlide = state.slides[state.currentSlideIndex]
      
      if (!currentSlide) return
      
      const element = currentSlide.elements.find(el => el.id === elementId)
      if (!element) return
      
      const newElement = {
        ...element,
        id: uuidv4(),
        x: element.x + 20,
        y: element.y + 20,
        zIndex: currentSlide.elements.length
      }
      
      get().updateSlide(currentSlide.id, {
        elements: [...currentSlide.elements, newElement]
      })
    },
    
    selectElements: (elementIds) => {
      set({ selectedElements: elementIds })
    },
    
    clearSelection: () => {
      set({ selectedElements: [] })
    },
    
    copyElements: () => {
      const state = get()
      const currentSlide = state.slides[state.currentSlideIndex]
      
      if (!currentSlide || state.selectedElements.length === 0) return
      
      const elementsToCopy = currentSlide.elements.filter(el =>
        state.selectedElements.includes(el.id)
      )
      
      set({ clipboard: elementsToCopy })
    },
    
    pasteElements: () => {
      const state = get()
      const currentSlide = state.slides[state.currentSlideIndex]
      
      if (!currentSlide || !state.clipboard) return
      
      const newElements = state.clipboard.map(el => ({
        ...el,
        id: uuidv4(),
        x: el.x + 20,
        y: el.y + 20,
        zIndex: currentSlide.elements.length
      }))
      
      get().updateSlide(currentSlide.id, {
        elements: [...currentSlide.elements, ...newElements]
      })
      
      // Select the newly pasted elements
      const newElementIds = newElements.map(el => el.id)
      get().selectElements(newElementIds)
    },
    
    setMode: (mode) => {
      set({ mode })
      if (mode === 'present') {
        get().clearSelection()
      }
    },
    
    setTheme: (theme) => {
      set({ theme })
    },
    
    updateCanvas: (updates) => {
      set((state) => ({
        canvas: { ...state.canvas, ...updates }
      }))
    },
    
    toggleSidebar: () => {
      set((state) => ({ sidebarOpen: !state.sidebarOpen }))
    },
    
    toggleProperties: () => {
      set((state) => ({ propertiesOpen: !state.propertiesOpen }))
    },
    
    toggleLayers: () => {
      set((state) => ({ layersOpen: !state.layersOpen }))
    },
    
    toggleTemplates: () => {
      set((state) => ({ templatesOpen: !state.templatesOpen }))
    },
    
    saveToHistory: () => {
      const state = get()
      const currentState = JSON.stringify(state.slides)
      
      // Remove any states after current index
      const newHistory = state.history.slice(0, state.historyIndex + 1)
      
      // Add current state
      newHistory.push(currentState)
      
      // Limit history size
      if (newHistory.length > state.maxHistorySize) {
        newHistory.shift()
      } else {
        state.historyIndex++
      }
      
      set({
        history: newHistory,
        historyIndex: Math.min(state.historyIndex + 1, state.maxHistorySize - 1)
      })
    },
    
    undo: () => {
      const state = get()
      if (state.historyIndex > 0) {
        const newIndex = state.historyIndex - 1
        const slides = JSON.parse(state.history[newIndex])
        set({
          slides,
          historyIndex: newIndex
        })
      }
    },
    
    redo: () => {
      const state = get()
      if (state.historyIndex < state.history.length - 1) {
        const newIndex = state.historyIndex + 1
        const slides = JSON.parse(state.history[newIndex])
        set({
          slides,
          historyIndex: newIndex
        })
      }
    },
    
    // Collaboration actions
    joinRoom: (roomId) => {
      set({ 
        roomId,
        isCollaborating: true 
      })
    },
    
    leaveRoom: () => {
      set({ 
        roomId: null,
        isCollaborating: false,
        collaborators: []
      })
    },
    
    addCollaborator: (collaborator) => {
      set((state) => ({
        collaborators: [...state.collaborators, collaborator]
      }))
    },
    
    removeCollaborator: (userId) => {
      set((state) => ({
        collaborators: state.collaborators.filter(c => c.userId !== userId)
      }))
    },
    
    updateCollaborator: (userId, updates) => {
      set((state) => ({
        collaborators: state.collaborators.map(c =>
          c.userId === userId ? { ...c, ...updates } : c
        )
      }))
    }
  }))
)

// Helper function to get default properties for different element types
function getDefaultElementProps(type) {
  switch (type) {
    case 'text':
      return {
        content: 'New Text',
        fontSize: 24,
        fontFamily: 'Inter',
        fontWeight: '400',
        color: '#000000',
        textAlign: 'left',
        lineHeight: 1.4
      }
    case 'shape':
      return {
        shapeType: 'rectangle',
        fill: '#3b82f6',
        stroke: '#1e40af',
        strokeWidth: 2,
        cornerRadius: 8
      }
    case 'image':
      return {
        src: '',
        alt: 'Image',
        objectFit: 'contain'
      }
    case 'video':
      return {
        src: '',
        controls: true,
        autoplay: false,
        loop: false
      }
    case 'chart':
      return {
        chartType: 'bar',
        data: {
          labels: ['A', 'B', 'C', 'D'],
          values: [10, 20, 15, 25]
        },
        colors: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']
      }
    case 'icon':
      return {
        iconName: 'star',
        size: 48,
        color: '#000000'
      }
    default:
      return {}
  }
}

// Subscribe to localStorage for persistence
useSlideStore.subscribe(
  (state) => state.slides,
  (slides) => {
    localStorage.setItem('slideEditor_slides', JSON.stringify(slides))
  }
)

useSlideStore.subscribe(
  (state) => state.currentSlideIndex,
  (index) => {
    localStorage.setItem('slideEditor_currentSlide', index.toString())
  }
)

// Load from localStorage on init
const savedSlides = localStorage.getItem('slideEditor_slides')
const savedCurrentSlide = localStorage.getItem('slideEditor_currentSlide')

if (savedSlides) {
  try {
    useSlideStore.setState({
      slides: JSON.parse(savedSlides),
      currentSlideIndex: parseInt(savedCurrentSlide) || 0
    })
  } catch (error) {
    console.error('Failed to load saved slides:', error)
  }
} else {
  // Create initial slide if no saved data
  useSlideStore.getState().addSlide()
}
