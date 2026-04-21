import React from 'react'
import { Shape } from 'react-konva'
import { useSlideStore } from '../stores/slideStore'

export function SelectionBox({ selectedElements, elements }) {
  const getBoundingBox = () => {
    const selectedElementObjs = elements.filter(el => 
      selectedElements.includes(el.id)
    )
    
    if (selectedElementObjs.length === 0) return null
    
    let minX = Infinity
    let minY = Infinity
    let maxX = -Infinity
    let maxY = -Infinity
    
    selectedElementObjs.forEach(element => {
      const x = element.x
      const y = element.y
      const width = element.width
      const height = element.height
      
      minX = Math.min(minX, x)
      minY = Math.min(minY, y)
      maxX = Math.max(maxX, x + width)
      maxY = Math.max(maxY, y + height)
    })
    
    return {
      x: minX - 5,
      y: minY - 5,
      width: maxX - minX + 10,
      height: maxY - minY + 10
    }
  }
  
  const boundingBox = getBoundingBox()
  
  if (!boundingBox) return null
  
  return (
    <Shape
      x={boundingBox.x}
      y={boundingBox.y}
      width={boundingBox.width}
      height={boundingBox.height}
      stroke="#3b82f6"
      strokeWidth={2}
      dash={[5, 5]}
      listening={false}
      perfectDrawEnabled={false}
    />
  )
}
