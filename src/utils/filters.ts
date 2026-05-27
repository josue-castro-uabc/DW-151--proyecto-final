import type { VideoGame, GameGenre } from '../types/game'


export function filterByGenre(
    games: VideoGame[],
    genre: GameGenre | 'All'
): VideoGame[] {
    if (genre === 'All') return games
    return games.filter(g => g.genre === genre)
}

export function searchGames(
    games: VideoGame[],
    query: string
): VideoGame[] {
    const q = query.toLowerCase()
    return games.filter(g =>
        g.title.toLowerCase().includes(q)
    )
}

export function sortByPrice(
    games: VideoGame[],
    order: 'asc' | 'desc' = 'asc'
): VideoGame[] {
    return [...games].sort((a, b) =>
        order === 'asc' ? a.price - b.price : b.price - a.price)
}