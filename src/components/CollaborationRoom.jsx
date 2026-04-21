import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import { 
  Users, 
  Copy, 
  Settings, 
  Mic, 
  MicOff, 
  Video, 
  VideoOff,
  MessageSquare,
  Share2,
  Phone,
  Monitor,
  UserPlus,
  Crown,
  Circle
} from 'lucide-react'
import { useSlideStore } from '../stores/slideStore'

export function CollaborationRoom() {
  const { roomId } = useParams()
  const navigate = useNavigate()
  const {
    collaborators,
    joinRoom,
    leaveRoom,
    addCollaborator,
    removeCollaborator,
    updateCollaborator
  } = useSlideStore()

  const [isConnected, setIsConnected] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOff, setIsVideoOff] = useState(false)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [showChat, setShowChat] = useState(true)

  // Mock collaborators for demo
  useEffect(() => {
    // Simulate joining room
    setIsConnected(true)
    
    // Add some mock collaborators
    const mockCollaborators = [
      {
        userId: 'user1',
        name: 'John Doe',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
        cursor: { x: 100, y: 100 },
        color: '#3b82f6',
        isHost: true,
        isMuted: false,
        isVideoOff: false
      },
      {
        userId: 'user2',
        name: 'Jane Smith',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c1ca?w=40&h=40&fit=crop&crop=face',
        cursor: { x: 200, y: 150 },
        color: '#10b981',
        isHost: false,
        isMuted: true,
        isVideoOff: true
      },
      {
        userId: 'user3',
        name: 'Bob Johnson',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
        cursor: { x: 300, y: 200 },
        color: '#f59e0b',
        isHost: false,
        isMuted: false,
        isVideoOff: false
      }
    ]

    mockCollaborators.forEach(collaborator => {
      addCollaborator(collaborator)
    })

    // Add some mock messages
    const mockMessages = [
      { id: 1, userId: 'user2', name: 'Jane Smith', text: 'Hey everyone! Ready to work on this presentation?', timestamp: new Date(Date.now() - 300000) },
      { id: 2, userId: 'user3', name: 'Bob Johnson', text: 'Yes! I think we should start with the title slide', timestamp: new Date(Date.now() - 240000) },
      { id: 3, userId: 'user1', name: 'John Doe', text: 'Great idea! I\'ll work on the title', timestamp: new Date(Date.now() - 180000) }
    ]
    setMessages(mockMessages)

    return () => {
      leaveRoom()
    }
  }, [roomId, joinRoom, leaveRoom, addCollaborator])

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: Date.now(),
        userId: 'current-user',
        name: 'You',
        text: newMessage,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, message])
      setNewMessage('')
    }
  }

  const handleLeaveRoom = () => {
    leaveRoom()
    navigate('/')
  }

  const copyRoomLink = () => {
    const link = `${window.location.origin}/collaborate/${roomId}`
    navigator.clipboard.writeText(link)
  }

  const toggleUserMute = (userId) => {
    const collaborator = collaborators.find(c => c.userId === userId)
    if (collaborator) {
      updateCollaborator(userId, { isMuted: !collaborator.isMuted })
    }
  }

  const toggleUserVideo = (userId) => {
    const collaborator = collaborators.find(c => c.userId === userId)
    if (collaborator) {
      updateCollaborator(userId, { isVideoOff: !collaborator.isVideoOff })
    }
  }

  return (
    <div className="h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-semibold text-gray-900">Collaboration Room</h1>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Circle className={`w-2 h-2 ${isConnected ? 'fill-green-500 text-green-500' : 'text-gray-400'}`} />
              {isConnected ? 'Connected' : 'Connecting...'}
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={copyRoomLink}
              className="btn-secondary flex items-center gap-2"
            >
              <Copy size={16} />
              Share Link
            </button>
            <button
              onClick={handleLeaveRoom}
              className="btn-secondary flex items-center gap-2"
            >
              <Phone size={16} />
              Leave
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Canvas Area */}
        <div className="flex-1 flex flex-col">
          {/* Collaborator Cursors */}
          <div className="relative flex-1 bg-white m-4 rounded-lg shadow-sm overflow-hidden">
            {/* Mock Canvas */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Monitor size={48} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Shared Canvas</h3>
                <p className="text-gray-500">All collaborators can edit here</p>
              </div>
            </div>

            {/* Collaborator Cursors */}
            {collaborators.map(collaborator => (
              <div
                key={collaborator.userId}
                className="collaboration-cursor"
                style={{
                  left: `${collaborator.cursor.x}px`,
                  top: `${collaborator.cursor.y}px`,
                  backgroundColor: collaborator.color
                }}
              />
            ))}
            
            {/* Collaborator Labels */}
            {collaborators.map(collaborator => (
              <div
                key={`label-${collaborator.userId}`}
                className="collaboration-label"
                style={{
                  left: `${collaborator.cursor.x + 10}px`,
                  top: `${collaborator.cursor.y - 25}px`
                }}
              >
                {collaborator.name}
              </div>
            ))}
          </div>

          {/* Bottom Controls */}
          <div className="bg-white border-t border-gray-200 px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className={`p-2 rounded-lg transition-colors ${
                    isMuted ? 'bg-gray-200 text-gray-600' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {isMuted ? <MicOff size={16} /> : <Mic size={16} />}
                </button>
                <button
                  onClick={() => setIsVideoOff(!isVideoOff)}
                  className={`p-2 rounded-lg transition-colors ${
                    isVideoOff ? 'bg-gray-200 text-gray-600' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {isVideoOff ? <VideoOff size={16} /> : <Video size={16} />}
                </button>
                <button className="p-2 bg-gray-100 rounded-lg text-gray-700">
                  <Settings size={16} />
                </button>
              </div>
              
              <div className="flex items-center gap-2">
                <button className="p-2 bg-gray-100 rounded-lg text-gray-700">
                  <Share2 size={16} />
                </button>
                <button
                  onClick={() => setShowChat(!showChat)}
                  className={`p-2 rounded-lg transition-colors ${
                    showChat ? 'bg-primary-100 text-primary-600' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  <MessageSquare size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
          {/* Collaborators */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900">Collaborators ({collaborators.length})</h3>
              <button className="p-1 hover:bg-gray-100 rounded">
                <UserPlus size={16} />
              </button>
            </div>
            
            <div className="space-y-2">
              {collaborators.map(collaborator => (
                <div key={collaborator.userId} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
                  <div className="relative">
                    <img
                      src={collaborator.avatar}
                      alt={collaborator.name}
                      className="w-8 h-8 rounded-full"
                    />
                    {collaborator.isHost && (
                      <Crown size={12} className="absolute -top-1 -right-1 text-yellow-500 fill-current" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {collaborator.name}
                    </p>
                    <div className="flex items-center gap-1">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          collaborator.isMuted ? 'bg-red-500' : 'bg-green-500'
                        }`}
                      />
                      <div
                        className={`w-2 h-2 rounded-full ${
                          collaborator.isVideoOff ? 'bg-red-500' : 'bg-green-500'
                        }`}
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => toggleUserMute(collaborator.userId)}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      {collaborator.isMuted ? <MicOff size={12} /> : <Mic size={12} />}
                    </button>
                    <button
                      onClick={() => toggleUserVideo(collaborator.userId)}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      {collaborator.isVideoOff ? <VideoOff size={12} /> : <Video size={12} />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat */}
          <AnimatePresence>
            {showChat && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="flex-1 flex flex-col"
              >
                <div className="p-4 border-b border-gray-200">
                  <h3 className="font-semibold text-gray-900">Chat</h3>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {messages.map(message => (
                    <div key={message.id} className="flex gap-2">
                      <img
                        src={message.userId === 'current-user' 
                          ? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
                          : collaborators.find(c => c.userId === message.userId)?.avatar
                        }
                        alt={message.name}
                        className="w-8 h-8 rounded-full flex-shrink-0"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-gray-900">{message.name}</span>
                          <span className="text-xs text-gray-500">
                            {message.timestamp.toLocaleTimeString()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700">{message.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="p-4 border-t border-gray-200">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Type a message..."
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                    />
                    <button
                      onClick={handleSendMessage}
                      className="btn-primary px-4 py-2"
                    >
                      Send
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
