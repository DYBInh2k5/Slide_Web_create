import React, { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Copy, 
  Trash2, 
  Download, 
  Upload,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  RotateCw,
  FlipHorizontal,
  FlipVertical,
  BringToFront,
  SendToBack
} from 'lucide-react'
import { useSlideStore } from '../stores/slideStore'

export function ContextMenu({ x, y, onClose }) {
  const menuRef = useRef(null)
  const {
    selectedElements,
    copyElements,
    pasteElements,
    deleteElement,
    duplicateElement,
    updateElement,
    clearSelection,
    clipboard
  } = useSlideStore()

  const hasSelection = selectedElements.length > 0
  const hasClipboard = clipboard && clipboard.length > 0

  const handleAction = (action) => {
    switch (action) {
      case 'copy':
        copyElements()
        break
      case 'paste':
        pasteElements()
        break
      case 'delete':
        selectedElements.forEach(id => deleteElement(id))
        break
      case 'duplicate':
        selectedElements.forEach(id => duplicateElement(id))
        break
      case 'bringToFront':
        selectedElements.forEach(id => {
          updateElement(id, { zIndex: 999 })
        })
        break
      case 'sendToBack':
        selectedElements.forEach(id => {
          updateElement(id, { zIndex: 0 })
        })
        break
      case 'lock':
        selectedElements.forEach(id => {
          updateElement(id, { locked: true })
        })
        break
      case 'unlock':
        selectedElements.forEach(id => {
          updateElement(id, { locked: false })
        })
        break
      case 'hide':
        selectedElements.forEach(id => {
          updateElement(id, { visible: false })
        })
        break
      case 'show':
        selectedElements.forEach(id => {
          updateElement(id, { visible: true })
        })
        break
      case 'rotate45':
        selectedElements.forEach(id => {
          updateElement(id, { 
            rotation: 45
          })
        })
        break
      case 'flipHorizontal':
        selectedElements.forEach(id => {
          updateElement(id, { 
            scaleX: -1
          })
        })
        break
      case 'flipVertical':
        selectedElements.forEach(id => {
          updateElement(id, { 
            scaleY: -1
          })
        })
        break
      default:
        break
    }
    onClose()
  }

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onClose()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  // Close on escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [onClose])

  const menuItems = [
    // Basic actions
    {
      label: 'Copy',
      icon: <Copy size={14} />,
      action: 'copy',
      disabled: !hasSelection,
      separator: true
    },
    {
      label: 'Paste',
      icon: <Download size={14} />,
      action: 'paste',
      disabled: !hasClipboard
    },
    {
      label: 'Duplicate',
      icon: <Copy size={14} />,
      action: 'duplicate',
      disabled: !hasSelection
    },
    {
      label: 'Delete',
      icon: <Trash2 size={14} />,
      action: 'delete',
      disabled: !hasSelection,
      danger: true,
      separator: true
    },

    // Transform actions
    {
      label: 'Rotate 45°',
      icon: <RotateCw size={14} />,
      action: 'rotate45',
      disabled: !hasSelection
    },
    {
      label: 'Flip Horizontal',
      icon: <FlipHorizontal size={14} />,
      action: 'flipHorizontal',
      disabled: !hasSelection
    },
    {
      label: 'Flip Vertical',
      icon: <FlipVertical size={14} />,
      action: 'flipVertical',
      disabled: !hasSelection,
      separator: true
    },

    // Layer actions
    {
      label: 'Bring to Front',
      icon: <BringToFront size={14} />,
      action: 'bringToFront',
      disabled: !hasSelection
    },
    {
      label: 'Send to Back',
      icon: <SendToBack size={14} />,
      action: 'sendToBack',
      disabled: !hasSelection,
      separator: true
    },

    // Visibility actions
    {
      label: 'Hide',
      icon: <EyeOff size={14} />,
      action: 'hide',
      disabled: !hasSelection
    },
    {
      label: 'Show',
      icon: <Eye size={14} />,
      action: 'show',
      disabled: !hasSelection,
      separator: true
    },

    // Lock actions
    {
      label: 'Lock',
      icon: <Lock size={14} />,
      action: 'lock',
      disabled: !hasSelection
    },
    {
      label: 'Unlock',
      icon: <Unlock size={14} />,
      action: 'unlock',
      disabled: !hasSelection
    }
  ]

  return (
    <AnimatePresence>
      <motion.div
        ref={menuRef}
        className="context-menu"
        initial={{ opacity: 0, scale: 0.95, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -10 }}
        transition={{ duration: 0.15 }}
        style={{
          position: 'fixed',
          left: `${x}px`,
          top: `${y}px`,
          zIndex: 1000
        }}
      >
        {menuItems.map((item, index) => (
          <React.Fragment key={item.action}>
            <button
              onClick={() => handleAction(item.action)}
              disabled={item.disabled}
              className={`context-menu-item ${
                item.danger ? 'danger' : ''
              } ${item.disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <span className="flex items-center gap-2">
                {item.icon}
                {item.label}
              </span>
            </button>
            {item.separator && <div className="context-menu-separator" />}
          </React.Fragment>
        ))}
      </motion.div>
    </AnimatePresence>
  )
}
