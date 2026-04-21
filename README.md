# Slide Master Pro - Professional Slide Editor

A modern, feature-rich slide editor with a Canva-like interface built with React, Vite, and modern web technologies.

## Features

### Core Functionality
- **Drag & Drop Interface** - Intuitive element manipulation
- **Real-time Collaboration** - Multi-user editing with live cursors
- **WYSIWYG Editor** - What you see is what you get editing
- **Advanced Animations** - Smooth transitions and micro-interactions
- **Template Gallery** - Pre-built templates for various use cases

### Editor Features
- **Multiple Element Types** - Text, shapes, images, videos, charts, icons
- **Transform Controls** - Resize, rotate, flip elements
- **Properties Panel** - Fine-tune element properties
- **Layer Management** - Organize elements with z-index control
- **Undo/Redo System** - Full history management

### Presentation Modes
- **Edit Mode** - Full editing capabilities
- **Present Mode** - Professional presentation view
- **Overview Mode** - Grid view of all slides

### Export & Sharing
- **PDF Export** - Generate PDF presentations
- **Image Export** - Export slides as PNG/JPG
- **JSON Export** - Save and load presentations
- **Share Links** - Collaborative sharing

### UI/UX
- **Modern Design System** - Component-based architecture
- **Dark Mode Support** - Toggle between light and dark themes
- **Responsive Design** - Works on all screen sizes
- **Loading States** - Smooth loading animations
- **Keyboard Shortcuts** - Power user shortcuts

## Technology Stack

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React DnD** - Drag and drop functionality
- **Konva.js** - 2D canvas library
- **Zustand** - State management
- **Lucide React** - Icon library

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **TypeScript Support** - Type safety (optional)

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/DYBInh2k5/Slide_Web_create.git
cd Slide_Web_create
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
|-- components/          # React components
|   |-- ui/              # Reusable UI components
|   |-- panels/          # Editor panels
|   |-- Header.jsx
|   |-- Sidebar.jsx
|   |-- SlideEditor.jsx
|   |-- PresentationView.jsx
|   |-- TemplateGallery.jsx
|   |-- CollaborationRoom.jsx
|-- stores/              # State management
|   |-- slideStore.js
|-- utils/               # Utility functions
|   |-- cn.js
|-- App.jsx              # Main app component
|-- main.jsx             # Entry point
|-- index.css            # Global styles
public/                  # Static assets
|-- favicon.svg
|-- site.webmanifest
```

## State Management

The application uses **Zustand** for state management with the following stores:

### Slide Store
- Slide management (create, update, delete)
- Element manipulation
- Canvas settings
- History/undo-redo
- Collaboration state

## Components Architecture

### UI Components (`src/components/ui/`)
- `Button` - Customizable button with variants
- `Card` - Card container with hover effects
- `Avatar` - User avatar with fallback
- `Tooltip` - Hover tooltips
- `Badge` - Status badges
- `LoadingSpinner` - Loading animations
- `Skeleton` - Loading skeleton screens

### Core Components
- **Header** - Navigation and actions
- **Sidebar** - Slide management and tools
- **SlideEditor** - Main editing canvas
- **Toolbar** - Editing tools and formatting
- **PropertiesPanel** - Element properties
- **ElementRenderer** - Canvas element rendering

## Features in Detail

### Drag & Drop System
- React DnD for drag and drop
- Visual feedback during dragging
- Drop zones for element placement
- Multi-selection support

### Real-time Collaboration
- WebSocket connections (planned)
- Live cursor tracking
- User presence indicators
- Chat system
- Audio/video controls

### Animation System
- Framer Motion for smooth animations
- Element entrance animations
- Slide transitions
- Micro-interactions
- Loading states

### Theme System
- Multiple pre-built themes
- Dark/light mode toggle
- Custom color schemes
- Theme persistence

## Keyboard Shortcuts

### Editing
- `Ctrl/Cmd + S` - Save
- `Ctrl/Cmd + Z` - Undo
- `Ctrl/Cmd + Shift + Z` - Redo
- `Ctrl/Cmd + C` - Copy
- `Ctrl/Cmd + V` - Paste
- `Delete` - Delete selected elements

### Navigation
- `Space` / `Arrow Right` - Next slide
- `Arrow Left` - Previous slide
- `F5` - Toggle present mode
- `F` - Toggle fullscreen
- `Escape` - Exit presentation mode

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Roadmap

### Phase 1 (Current)
- [x] Basic slide editor
- [x] Drag and drop interface
- [x] Template system
- [x] Export functionality
- [x] Collaboration features

### Phase 2 (Upcoming)
- [ ] Advanced chart types
- [ ] Cloud storage integration
- [ ] Real-time sync
- [ ] Mobile app
- [ ] Plugin system

### Phase 3 (Future)
- [ ] AI-powered suggestions
- [ ] Advanced animations
- [ ] 3D elements
- [ ] VR presentation mode

## Acknowledgments

- [React](https://reactjs.org/) - UI framework
- [Vite](https://vitejs.dev/) - Build tool
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Konva](https://konvajs.org/) - 2D canvas library
- [Lucide](https://lucide.dev/) - Icon library

---

Made with love by the Slide Master Pro team!
