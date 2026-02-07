import { NextResponse } from 'next/server'

interface Video {
  id: string
  title: string
  channel: string
  thumbnail: string
  views?: string
  publishedAt?: string
}

// Mock video database for demo purposes
const mockVideos: Video[] = [
  {
    id: 'dQw4w9WgXcQ',
    title: 'Rick Astley - Never Gonna Give You Up (Official Music Video)',
    channel: 'Rick Astley',
    thumbnail: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
    views: '1.4B'
  },
  {
    id: 'jNQXAC9IVRw',
    title: 'Me at the zoo',
    channel: 'jawed',
    thumbnail: 'https://i.ytimg.com/vi/jNQXAC9IVRw/hqdefault.jpg',
    views: '280M'
  },
  {
    id: '9bZkp7q19f0',
    title: 'PSY - GANGNAM STYLE(강남스타일) M/V',
    channel: 'officialpsy',
    thumbnail: 'https://i.ytimg.com/vi/9bZkp7q19f0/hqdefault.jpg',
    views: '4.8B'
  },
  {
    id: 'kJQP7kiw5Fk',
    title: 'Luis Fonsi - Despacito ft. Daddy Yankee',
    channel: 'Luis Fonsi',
    thumbnail: 'https://i.ytimg.com/vi/kJQP7kiw5Fk/hqdefault.jpg',
    views: '8.3B'
  },
  {
    id: 'OPf0YbXqDm0',
    title: 'Mark Ronson - Uptown Funk (Official Video) ft. Bruno Mars',
    channel: 'Mark Ronson',
    thumbnail: 'https://i.ytimg.com/vi/OPf0YbXqDm0/hqdefault.jpg',
    views: '4.7B'
  },
  {
    id: '2Vv-BfVoq4g',
    title: 'Ed Sheeran - Perfect (Official Music Video)',
    channel: 'Ed Sheeran',
    thumbnail: 'https://i.ytimg.com/vi/2Vv-BfVoq4g/hqdefault.jpg',
    views: '3.7B'
  },
  {
    id: 'RgKAFK5djSk',
    title: 'Wiz Khalifa - See You Again ft. Charlie Puth [Official Video]',
    channel: 'Wiz Khalifa',
    thumbnail: 'https://i.ytimg.com/vi/RgKAFK5djSk/hqdefault.jpg',
    views: '6.1B'
  },
  {
    id: 'CevxZvSJLk8',
    title: 'Katy Perry - Roar (Official Music Video)',
    channel: 'Katy Perry',
    thumbnail: 'https://i.ytimg.com/vi/CevxZvSJLk8/hqdefault.jpg',
    views: '3.9B'
  }
]

// Additional videos for different categories
const programmingVideos: Video[] = [
  {
    id: 'rfscVS0vtbw',
    title: 'Learn Python - Full Course for Beginners',
    channel: 'freeCodeCamp.org',
    thumbnail: 'https://i.ytimg.com/vi/rfscVS0vtbw/hqdefault.jpg',
    views: '40M'
  },
  {
    id: 'PkZNo7MFNFg',
    title: 'JavaScript Tutorial for Beginners: Learn JavaScript in 1 Hour',
    channel: 'Programming with Mosh',
    thumbnail: 'https://i.ytimg.com/vi/PkZNo7MFNFg/hqdefault.jpg',
    views: '18M'
  },
  {
    id: 'mU6anWqZJcc',
    title: 'Golang Tutorial for Beginners | Full Go Course',
    channel: 'TechWorld with Nana',
    thumbnail: 'https://i.ytimg.com/vi/mU6anWqZJcc/hqdefault.jpg',
    views: '2.1M'
  },
  {
    id: 'qz0aGYrrlhU',
    title: 'HTML Tutorial for Beginners: HTML Crash Course',
    channel: 'Programming with Mosh',
    thumbnail: 'https://i.ytimg.com/vi/qz0aGYrrlhU/hqdefault.jpg',
    views: '10M'
  }
]

const funnyVideos: Video[] = [
  {
    id: 'wCF3ywukQYA',
    title: 'Charlie bit my finger - again !',
    channel: 'HDCYT',
    thumbnail: 'https://i.ytimg.com/vi/wCF3ywukQYA/hqdefault.jpg',
    views: '897M'
  },
  {
    id: 'VGj5EffwnDg',
    title: 'Funny Cats Compilation [Most See] Funny Cat Videos Ever Part 1',
    channel: 'Tiger Productions',
    thumbnail: 'https://i.ytimg.com/vi/VGj5EffwnDg/hqdefault.jpg',
    views: '45M'
  },
  {
    id: 'EIyixC9NsLI',
    title: 'BEST of BABIES 😍 Funniest Babies of the Week',
    channel: 'Funny Babies',
    thumbnail: 'https://i.ytimg.com/vi/EIyixC9NsLI/hqdefault.jpg',
    views: '28M'
  }
]

function analyzeQuery(query: string): { videos: Video[], agentMessage: string } {
  const lowerQuery = query.toLowerCase()

  let videos: Video[] = []
  let agentMessage = ''

  if (lowerQuery.includes('python') || lowerQuery.includes('javascript') ||
      lowerQuery.includes('programming') || lowerQuery.includes('coding') ||
      lowerQuery.includes('tutorial') || lowerQuery.includes('learn') ||
      lowerQuery.includes('golang') || lowerQuery.includes('html')) {
    videos = [...programmingVideos]
    agentMessage = `🤖 I found ${videos.length} educational programming videos for you! These tutorials are perfect for learning and skill development.`
  } else if (lowerQuery.includes('funny') || lowerQuery.includes('comedy') ||
             lowerQuery.includes('cat') || lowerQuery.includes('laugh') ||
             lowerQuery.includes('humor')) {
    videos = [...funnyVideos]
    agentMessage = `🤖 I've curated ${videos.length} hilarious videos that should make you smile! Get ready to laugh! 😂`
  } else if (lowerQuery.includes('music') || lowerQuery.includes('song') ||
             lowerQuery.includes('trending') || lowerQuery.includes('popular')) {
    videos = [...mockVideos]
    agentMessage = `🤖 Here are ${videos.length} trending music videos! These are some of the most popular videos on YouTube with billions of views! 🎵`
  } else {
    // Default: show a mix
    videos = [...mockVideos.slice(0, 4), ...programmingVideos.slice(0, 2), ...funnyVideos.slice(0, 2)]
    agentMessage = `🤖 I found ${videos.length} videos related to "${query}". I've mixed in some trending content, educational material, and entertainment for you!`
  }

  return { videos, agentMessage }
}

export async function POST(request: Request) {
  try {
    const { query } = await request.json()

    if (!query) {
      return NextResponse.json(
        { error: 'Query is required' },
        { status: 400 }
      )
    }

    const result = analyzeQuery(query)

    return NextResponse.json(result)
  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json(
      { error: 'Failed to search videos' },
      { status: 500 }
    )
  }
}
