export type GameGenre = 
 | 'Action' | 'RPG' | 'Strategy' 
 | 'Sports' | 'Horror' | 'Adventure' 
export interface VideoGame { 
 id: number 
 title: string 
 genre: GameGenre 
 price: number 
 inStock: boolean 
 rating: number // 1-10 
 cover: string // Para la UI, robaremos imágenes de SteamGridDB (https://www.steamgriddb.com/) - mala práctica pero no me importa, será para un proyecto escolar extremadamente breve
} 
export interface CartItem { 
 game: VideoGame 
 quantity: number 
} 
export interface StoreState { 
 inventory: VideoGame[] 
 cart: CartItem[] 
 searchQuery: string 
 selectedGenre: GameGenre | 'All' 
 currentView: 'Inventory' | 'Cart'
} 
