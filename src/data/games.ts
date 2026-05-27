import type { VideoGame } from '../types/game'


export const games: VideoGame[] = [{
        id: 1,
        title: 'Elden Ring',
        genre: 'RPG',
        price: 59.99,
        inStock: true,
        rating: 10,
        cover: 'https://shared.steamstatic.com/store_item_assets/steam/apps/1245620/library_600x900_2x.jpg?t=1748630517'
    }, {
        id: 2,
        title: 'EA Sports FC 25',
        genre: 'Sports',
        price: 69.99,
        inStock: true,
        rating: 7,
        cover: 'https://shared.steamstatic.com/store_item_assets/steam/apps/2669320/c5ddf022ee6adee9aa6a6a6e8cb9e1c8b8490022/library_600x900_2x.jpg?t=1752681605'
    }, {
        id: 3,
        title: 'Resident Evil 4',
        genre: 'Horror',
        price: 49.99,
        inStock: false,
        rating: 9,
        cover: 'https://shared.steamstatic.com/store_item_assets/steam/apps/2050650/library_600x900_2x.jpg?t=1736295896'
    }, {
        id: 4,
        title: 'Zelda: TotK',
        genre: 'Adventure',
        price: 69.99,
        inStock: true,
        rating: 10,
        cover: 'https://cdn2.steamgriddb.com/grid/ae758fbcbd5bd841516c53b3c08ebc6f.png'
    }, {
        id: 5,
        title: 'Civilization VII',
        genre: 'Strategy',
        price: 54.99,
        inStock: true,
        rating: 8,
        cover: 'https://shared.steamstatic.com/store_item_assets/steam/apps/1295660/library_600x900_2x.jpg?t=1761344823'
    }, {
        id: 6,
        title: 'DOOM',
        genre: 'Action',
        price: 4.99,
        inStock: true,
        rating: 9,
        cover: 'https://cdn2.steamgriddb.com/grid/ef58f7ffe086514aa0164c7fc4f6cea8.png'
    }, // Agrega más juegos aquí... 
]