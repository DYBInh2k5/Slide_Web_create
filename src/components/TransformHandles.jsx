import React, { useState, useRef } from 'react'
import { Line, Circle } from 'react-konva'
import { useSlideStore } from '../stores/slideStore'

export function TransformHandles({ element, elementRef, onUpdate }) {
  const [isResizing, setIsResizing] = useState(null)
  const [isRotating, setIsRotating] = useState(false)
  const { updateElement } = useSlideStore()

  // Handle resize
  const handleResizeStart = (handle) => (e) => {
    e.cancelBubble = true
    setIsResizing(handle)
  }

  const handleResizeMove = (e) => {
    if (!isResizing) return

    const stage = elementRef.current.getStage()
    const pointerPos = stage.getPointerPosition()
    
    if (!pointerPos) return

    const elementPos = {
      x: element.x,
      y: element.y
    }

    const newSize = calculateNewSize(element, pointerPos, isResizing)
    onUpdate(newSize)
  }

  const handleResizeEnd = () => {
    setIsResizing(null)
  }

  // Handle rotation
  const handleRotateStart = (e) => {
    e.cancelBubble = true
    setIsRotating(true)
  }

  const handleRotateMove = (e) => {
    if (!isRotating) return

    const stage = elementRef.current.getStage()
    const pointerPos = stage.getPointerPosition()
    
    if (!pointerPos) return

    const center = {
      x: element.x + element.width / 2,
      y: element.y + element.height / 2
    }

    const angle = Math.atan2(
      pointerPos.y - center.y,
      pointerPos.x - center.x
    ) * 180 / Math.PI + 90

    onUpdate({ rotation: angle })
  }

  const handleRotateEnd = () => {
    setIsRotating(false)
  }

  // Add event listeners
  React.useEffect(() => {
    const stage = elementRef.current?.getStage()
    if (!stage) return

    if (isResizing || isRotating) {
      stage.on('mousemove', isResizing ? handleResizeMove : handleRotateMove)
      stage.on('mouseup', isResizing ? handleResizeEnd : handleRotateEnd)
      stage.on('touchmove', isResizing ? handleResizeMove : handleRotateMove)
      stage.on('touchend', isResizing ? handleResizeEnd : handleRotateEnd)
    }

    return () => {
      stage.off('mousemove', handleResizeMove)
      stage.off('mouseup', handleResizeEnd)
      stage.off('touchmove', handleResizeMove)
      stage.off('touchend', handleResizeEnd)
    }
  }, [isResizing, isRotating])

  // Calculate new size based on resize handle
  const calculateNewSize = (element, pointerPos, handle) => {
    const { x, y, width, height } = element
    
    switch (handle) {
      case 'top-left':
        return {
          x: pointerPos.x,
          y: pointerPos.y,
          width: x + width - pointerPos.x,
          height: y + height - pointerPos.y
        }
      case 'top-right':
        return {
          x: x,
          y: pointerPos.y,
          width: pointerPos.x - x,
          height: y + height - pointerPos.y
        }
      case 'bottom-left':
        return {
          x: pointerPos.x,
          y: y,
          width: x + width - pointerPos.x,
          height: pointerPos.y - y
        }
      case 'bottom-right':
        return {
          x: x,
          y: y,
          width: pointerPos.x - x,
          height: pointerPos.y - y
        }
      case 'top':
        return {
          x: x,
          y: pointerPos.y,
          width: width,
          height: y + height - pointerPos.y
        }
      case 'right':
        return {
          x: x,
          y: y,
          width: pointerPos.x - x,
          height: height
        }
      case 'bottom':
        return {
          x: x,
          y: y,
          width: width,
          height: pointerPos.y - y
        }
      case 'left':
        return {
          x: pointerPos.x,
          y: y,
          width: x + width - pointerPos.x,
          height: height
        }
      default:
        return element
    }
  }

  // Selection border
  const borderPoints = [
    { x: element.x, y: element.y }, // top-left
    { x: element.x + element.width, y: element.y }, // top-right
    { x: element.x + element.width, y: element.y + element.height }, // bottom-right
    { x: element.x, y: element.y + element.height }, // bottom-left
    { x: element.x, y: element.y } // close path
  ]

  // Resize handles
  const resizeHandles = [
    { x: element.x, y: element.y, cursor: 'nw-resize', handle: 'top-left' },
    { x: element.x + element.width / 2, y: element.y, cursor: 'n-resize', handle: 'top' },
    { x: element.x + element.width, y: element.y, cursor: 'ne-resize', handle: 'top-right' },
    { x: element.x + element.width, y: element.y + element.height / 2, cursor: 'e-resize', handle: 'right' },
    { x: element.x + element.width, y: element.y + element.height, cursor: 'se-resize', handle: 'bottom-right' },
    { x: element.x + element.width / 2, y: element.y + element.height, cursor: 's-resize', handle: 'bottom' },
    { x: element.x, y: element.y + element.height, cursor: 'sw-resize', handle: 'bottom-left' },
    { x: element.x, y: element.y + element.height / 2, cursor: 'w-resize', handle: 'left' }
  ]

  // Rotation handle
  const rotationHandle = {
    x: element.x + element.width / 2,
    y: element.y - 30
  }

  return (
    <>
      {/* Selection Border */}
      <Line
        points={borderPoints.flatMap(p => [p.x, p.y])}
        stroke="#3b82f6"
        strokeWidth={2}
        strokeScaleEnabled={false}
        listening={false}
      />

      {/* Resize Handles */}
      {resizeHandles.map((handle, index) => (
        <Circle
          key={index}
          x={handle.x}
          y={handle.y}
          radius={6}
          fill="#ffffff"
          stroke="#3b82f6"
          strokeWidth={2}
          strokeScaleEnabled={false}
          onMouseDown={handleResizeStart(handle.handle)}
          onTouchStart={handleResizeStart(handle.handle)}
          perfectDrawEnabled={false}
        />
      ))}

      {/* Rotation Handle */}
      <Line
        points={[
          element.x + element.width / 2,
          element.y,
          rotationHandle.x,
          rotationHandle.y
        ]}
        stroke="#3b82f6"
        strokeWidth={1}
        strokeScaleEnabled={false}
        listening={false}
      />
      
      <Circle
        x={rotationHandle.x}
        y={rotationHandle.y}
        radius={8}
        fill="#3b82f6"
        stroke="#ffffff"
        strokeWidth={2}
        strokeScaleEnabled={false}
        onMouseDown={handleRotateStart}
        onTouchStart={handleRotateStart}
        perfectDrawEnabled={false}
      />
    </>
  )
}
