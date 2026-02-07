import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { currentVideo, searchHistory } = await request.json()

    let suggestion = ''

    if (currentVideo) {
      const title = currentVideo.title.toLowerCase()

      if (title.includes('music') || title.includes('song')) {
        suggestion = `🎵 Based on "${currentVideo.title}", you might enjoy exploring more music videos! Try searching for "top charts 2024" or "indie music playlist".`
      } else if (title.includes('tutorial') || title.includes('learn') || title.includes('python') || title.includes('javascript')) {
        suggestion = `💡 Since you're watching "${currentVideo.title}", I recommend checking out advanced tutorials or practical project videos to apply what you've learned!`
      } else if (title.includes('funny') || title.includes('comedy')) {
        suggestion = `😂 Enjoying comedy? Try searching for "stand up comedy specials" or "funny pranks compilation" for more laughs!`
      } else {
        suggestion = `✨ Based on "${currentVideo.title}", you might like similar content. Try refining your search with more specific keywords or explore related channels!`
      }
    } else if (searchHistory && searchHistory.length > 0) {
      const lastSearch = searchHistory[searchHistory.length - 1].toLowerCase()

      if (lastSearch.includes('music')) {
        suggestion = `🎵 Your search history shows interest in music. Try exploring "music production tutorials" or "acoustic covers" for variety!`
      } else if (lastSearch.includes('programming') || lastSearch.includes('coding')) {
        suggestion = `💻 You've been learning programming! Consider searching for "code review best practices" or "software architecture patterns" to level up!`
      } else {
        suggestion = `🔍 Based on your recent searches, try exploring related topics or diving deeper into specific aspects of "${searchHistory[searchHistory.length - 1]}"!`
      }
    } else {
      suggestion = `🤖 I'm here to help! Search for any topic and I'll find the best videos for you. Try "learn web development", "meditation music", or "cooking recipes"!`
    }

    return NextResponse.json({ suggestion })
  } catch (error) {
    console.error('Suggestion error:', error)
    return NextResponse.json(
      { error: 'Failed to generate suggestions' },
      { status: 500 }
    )
  }
}
