'use client'

import { useState } from 'react'
import axios from 'axios'

interface Video {
  id: string
  title: string
  channel: string
  thumbnail: string
  views?: string
  publishedAt?: string
  duration?: string
}

export default function Home() {
  const [query, setQuery] = useState('')
  const [videos, setVideos] = useState<Video[]>([])
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)
  const [loading, setLoading] = useState(false)
  const [agentMessage, setAgentMessage] = useState('')
  const [chatHistory, setChatHistory] = useState<Array<{role: string, message: string}>>([])

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return

    setLoading(true)
    setAgentMessage('🤖 Analyzing your request...')

    try {
      const response = await axios.post('/api/search', { query })
      setVideos(response.data.videos)
      setAgentMessage(response.data.agentMessage)
      setChatHistory(prev => [...prev,
        { role: 'user', message: query },
        { role: 'agent', message: response.data.agentMessage }
      ])
    } catch (error) {
      setAgentMessage('❌ Error searching videos. Please try again.')
    }
    setLoading(false)
  }

  const handleVideoClick = (video: Video) => {
    setSelectedVideo(video)
    setAgentMessage(`🎬 Now playing: ${video.title}`)
  }

  const getSuggestions = async () => {
    setLoading(true)
    try {
      const response = await axios.post('/api/suggest', {
        currentVideo: selectedVideo,
        searchHistory: chatHistory.filter(h => h.role === 'user').map(h => h.message)
      })
      setAgentMessage(response.data.suggestion)
      setChatHistory(prev => [...prev,
        { role: 'agent', message: response.data.suggestion }
      ])
    } catch (error) {
      setAgentMessage('❌ Error getting suggestions.')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-red-500">
            📺 YouTube Agent
          </h1>
          <p className="text-gray-400">AI-powered video search and discovery</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <form onSubmit={handleSearch} className="mb-6">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What would you like to watch? (e.g., 'funny cat videos', 'learn Python')"
                  className="flex-1 px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-red-500"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold disabled:opacity-50"
                >
                  {loading ? '⏳' : '🔍'}
                </button>
              </div>
            </form>

            {agentMessage && (
              <div className="mb-6 p-4 bg-gray-800 rounded-lg border border-gray-700">
                <p className="text-sm text-gray-300">{agentMessage}</p>
              </div>
            )}

            {selectedVideo && (
              <div className="mb-6">
                <div className="aspect-video bg-black rounded-lg overflow-hidden mb-4">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${selectedVideo.id}`}
                    title={selectedVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                <h2 className="text-2xl font-bold mb-2">{selectedVideo.title}</h2>
                <p className="text-gray-400 mb-4">{selectedVideo.channel}</p>
                <button
                  onClick={getSuggestions}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm"
                >
                  🤖 Get AI Recommendations
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {videos.map((video) => (
                <div
                  key={video.id}
                  onClick={() => handleVideoClick(video)}
                  className="cursor-pointer bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-750 transition-colors border border-gray-700 hover:border-red-500"
                >
                  <div className="aspect-video bg-gray-700 relative">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-sm mb-1 line-clamp-2">
                      {video.title}
                    </h3>
                    <p className="text-xs text-gray-400">{video.channel}</p>
                    {video.views && (
                      <p className="text-xs text-gray-500 mt-1">{video.views} views</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 sticky top-4">
              <h3 className="text-xl font-bold mb-4">💬 Agent Chat</h3>
              <div className="space-y-3 max-h-96 overflow-y-auto mb-4">
                {chatHistory.length === 0 ? (
                  <p className="text-gray-500 text-sm">
                    Search for videos to start chatting with the AI agent!
                  </p>
                ) : (
                  chatHistory.map((chat, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-lg text-sm ${
                        chat.role === 'user'
                          ? 'bg-blue-900 ml-4'
                          : 'bg-gray-700 mr-4'
                      }`}
                    >
                      <p className="font-semibold text-xs mb-1">
                        {chat.role === 'user' ? '👤 You' : '🤖 Agent'}
                      </p>
                      <p>{chat.message}</p>
                    </div>
                  ))
                )}
              </div>
              <div className="border-t border-gray-700 pt-4">
                <h4 className="text-sm font-semibold mb-2">Quick Actions:</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => setQuery('trending music videos')}
                    className="w-full text-left px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded text-sm"
                  >
                    🎵 Trending Music
                  </button>
                  <button
                    onClick={() => setQuery('educational programming tutorials')}
                    className="w-full text-left px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded text-sm"
                  >
                    💻 Learn Programming
                  </button>
                  <button
                    onClick={() => setQuery('funny comedy sketches')}
                    className="w-full text-left px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded text-sm"
                  >
                    😂 Comedy
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
