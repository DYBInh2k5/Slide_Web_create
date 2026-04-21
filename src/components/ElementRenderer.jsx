import React, { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Shape, Image, Text } from 'react-konva'
import { 
  RotateCw, 
  Trash2, 
  Copy, 
  Lock, 
  Unlock, 
  Eye, 
  EyeOff 
} from 'lucide-react'
import { useSlideStore } from '../stores/slideStore'
import { TransformHandles } from './TransformHandles'

export function ElementRenderer({ element, isSelected, onSelect }) {
  const {
    updateElement,
    deleteElement,
    duplicateElement,
    selectedElements,
    selectElements
  } = useSlideStore()

  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const elementRef = useRef(null)

  // Handle element selection
  const handleClick = (e) => {
    e.cancelBubble = true
    if (!e.evt.shiftKey) {
      selectElements([element.id])
    } else {
      const newSelection = isSelected 
        ? selectedElements.filter(id => id !== element.id)
        : [...selectedElements, element.id]
      selectElements(newSelection)
    }
  }

  // Handle drag start
  const handleDragStart = (e) => {
    setIsDragging(true)
    if (!isSelected) {
      selectElements([element.id])
    }
  }

  // Handle drag move
  const handleDragMove = (e) => {
    if (!isDragging) return

    const newPos = {
      x: e.target.x(),
      y: e.target.y()
    }

    updateElement(element.id, newPos)
  }

  // Handle drag end
  const handleDragEnd = () => {
    setIsDragging(false)
  }

  // Render element based on type
  const renderElement = () => {
    const commonProps = {
      x: element.x,
      y: element.y,
      width: element.width,
      height: element.height,
      rotation: element.rotation || 0,
      opacity: element.opacity || 1,
      visible: element.visible !== false,
      draggable: !element.locked,
      onDragStart: handleDragStart,
      onDragMove: handleDragMove,
      onDragEnd: handleDragEnd,
      onClick: handleClick,
      onTap: handleClick,
      ref: elementRef
    }

    switch (element.type) {
      case 'text':
        return (
          <Text
            {...commonProps}
            text={element.content || 'Text'}
            fontSize={element.fontSize || 24}
            fontFamily={element.fontFamily || 'Inter'}
            fontStyle={element.fontStyle || 'normal'}
            fontWeight={element.fontWeight || 'normal'}
            fill={element.color || '#000000'}
            align={element.textAlign || 'left'}
            verticalAlign={element.verticalAlign || 'top'}
            lineHeight={element.lineHeight || 1.4}
            wrap='word'
            perfectDrawEnabled={false}
          />
        )

      case 'shape':
        const shapeProps = {
          ...commonProps,
          fill: element.fill || '#3b82f6',
          stroke: element.stroke || '#1e40af',
          strokeWidth: element.strokeWidth || 2,
          cornerRadius: element.cornerRadius || 0
        }

        switch (element.shapeType) {
          case 'rectangle':
            return <Shape {...shapeProps} />
          case 'circle':
            return (
              <Shape
                {...shapeProps}
                width={Math.min(element.width, element.height)}
                height={Math.min(element.width, element.height)}
              />
            )
          case 'triangle':
            return (
              <Shape
                {...shapeProps}
                sceneFunc={(context, shape) => {
                  context.beginPath()
                  context.moveTo(0, shape.height())
                  context.lineTo(shape.width() / 2, 0)
                  context.lineTo(shape.width(), shape.height())
                  context.closePath()
                  context.fillStrokeShape(shape)
                }}
              />
            )
          case 'star':
            return (
              <Shape
                {...shapeProps}
                sceneFunc={(context, shape) => {
                  const cx = shape.width() / 2
                  const cy = shape.height() / 2
                  const spikes = 5
                  const outerRadius = Math.min(shape.width(), shape.height()) / 2
                  const innerRadius = outerRadius / 2
                  
                  context.beginPath()
                  for (let i = 0; i < spikes * 2; i++) {
                    const radius = i % 2 === 0 ? outerRadius : innerRadius
                    const angle = (i * Math.PI) / spikes - Math.PI / 2
                    const x = cx + Math.cos(angle) * radius
                    const y = cy + Math.sin(angle) * radius
                    
                    if (i === 0) {
                      context.moveTo(x, y)
                    } else {
                      context.lineTo(x, y)
                    }
                  }
                  context.closePath()
                  context.fillStrokeShape(shape)
                }}
              />
            )
          case 'heart':
            return (
              <Shape
                {...shapeProps}
                sceneFunc={(context, shape) => {
                  const width = shape.width()
                  const height = shape.height()
                  const x = width / 2
                  const y = height / 2
                  
                  context.beginPath()
                  context.moveTo(x, height * 0.3)
                  context.bezierCurveTo(x, height * 0.1, width * 0.1, height * 0.1, width * 0.1, height * 0.3)
                  context.bezierCurveTo(width * 0.1, height * 0.5, x, height * 0.7, x, height)
                  context.bezierCurveTo(x, height * 0.7, width * 0.9, height * 0.5, width * 0.9, height * 0.3)
                  context.bezierCurveTo(width * 0.9, height * 0.1, x, height * 0.1, x, height * 0.3)
                  context.closePath()
                  context.fillStrokeShape(shape)
                }}
              />
            )
          default:
            return <Shape {...shapeProps} />
        }

      case 'image':
        return (
          <Image
            {...commonProps}
            image={element.image}
            fit={element.objectFit || 'contain'}
          />
        )

      case 'video':
        return (
          <Shape
            {...commonProps}
            fill='#000000'
            sceneFunc={(context, shape) => {
              context.fillShape(shape)
              context.fillStyle = '#ffffff'
              context.font = '20px Arial'
              context.textAlign = 'center'
              context.fillText('Video', shape.width() / 2, shape.height() / 2)
            }}
          />
        )

      case 'chart':
        return (
          <SimpleChart
            {...commonProps}
            data={element.data}
            type={element.chartType || 'bar'}
            colors={element.colors || ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']}
          />
        )

      case 'icon':
        return (
          <Shape
            {...commonProps}
            fill={element.color || '#000000'}
            sceneFunc={(context, shape) => {
              // Simple icon rendering - would be replaced with actual icon library
              context.font = `${element.size || 24}px Arial`
              context.fillStyle = element.color || '#000000'
              context.textAlign = 'center'
              context.textBaseline = 'middle'
              context.fillText('Icon', shape.width() / 2, shape.height() / 2)
            }}
          />
        )

      default:
        return null
    }
  }

  return (
    <>
      {renderElement()}
      
      {/* Selection and Transform Handles */}
      {isSelected && (
        <TransformHandles
          element={element}
          elementRef={elementRef}
          onUpdate={(updates) => updateElement(element.id, updates)}
        />
      )}
    </>
  )
}

// Simple Chart Component
function SimpleChart({ data, type, colors, ...props }) {
  const maxValue = Math.max(...data.values)
  
  if (type === 'bar') {
    return (
      <Shape
        {...props}
        sceneFunc={(context, shape) => {
          const barWidth = shape.width() / data.values.length
          const scale = shape.height() / maxValue
          
          data.values.forEach((value, index) => {
            const barHeight = value * scale
            const x = index * barWidth
            const y = shape.height() - barHeight
            
            context.fillStyle = colors[index % colors.length]
            context.fillRect(x, y, barWidth - 2, barHeight)
          })
        }}
      />
    )
  }
  
  return null
}
