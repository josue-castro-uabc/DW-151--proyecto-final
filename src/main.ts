import './style.css'
import { games } from './data/games'
import type { VideoGame, StoreState, CartItem } from './types/game'
import { filterByGenre, searchGames } from './utils/filters'
import Toast from 'typescript-toastify';  // Para la muestra de notificaciones Toast.
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';  // Para la modificación de archivos PDF.


// Clave única para guardar nuestro carrito
const LOCAL_STORAGE_KEY = '1199255_proyecto_final_cart';

// Guarda el estado actual del carrito en localStorage
function saveCartToStorage(): void {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state.cart));
}

// Carga el carrito desde localStorage si existe
function loadCartFromStorage(): CartItem[] {
  const savedCart = localStorage.getItem(LOCAL_STORAGE_KEY);
  try {
    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    console.error("Error cargando el carrito desde localStorage:", error);
    return [];
  }
}


// Estado tipado de la aplicación
const state: StoreState = {
  inventory: games,
  cart: loadCartFromStorage(), // guardamos los juegos agregados a comprar aqui
  searchQuery: '',
  selectedGenre: 'All',
  currentView: 'Inventory'  // La vista a mostrar en la página
}


// Tarjeta que aparece con los datos del juego: 'game' solo tiene la información, aqui le damos forma
function renderCard(game: VideoGame): string {
  const inputId = `quantity-${game.id}` // id único para la entrada de cantidad, para que lo encontremos y usemos después

  const stockClass = game.inStock
    ? 'text-green-100 bg-green-800'
    : 'text-red-100 bg-red-800'
  
  return `
    <div class="bg-gray-900 text-gray-100 rounded-xl shadow p-4 flex flex-col gap-2">
      <div class="text-4xl text-center"><img src="${game.cover}"></div>
      <h3 class="font-bold text-lg">${game.title}</h3>
      <span class="text-sm text-gray-500">${game.genre}</span>
      <div class="flex justify-between items-center mt-auto">
        <span class="font-bold text-blue-600">$${game.price}</span>
        <span class="text-xs px-2 py-1 rounded-full ${stockClass}">
          ${game.inStock ? '✅ En stock' : '❌ Agotado'}
        </span>
      </div>
      <div>${game.inStock ? `<br> 
        <label for="${inputId}">Quantity: </label>
        <div class="flex justify-between items-center mt-auto">
          <input type="number" id="${inputId}" name="quantity" min="1" value="1" class="w-auto px-4 py-2 rounded-lg border border-gray-300">
          <button onclick="addToCart(${game.id}, '${inputId}')" class="w-fit px-4 py-2 font-bold rounded-full bg-blue-800 hover:bg-blue-600  cursor-pointer transition-colors text-blue-100">Agregar</button>` : ``}
        </div>
      </div>
    </div>
  `
  // Usamos `` para tener contenido multilínea.
  // No podemos mandar objetos complejos directamente a métodos llamados desde HTML, pero podemos mandar objetos simples como cadenas.
}

// Tarjeta que aparece con los datos de lo agregado al carrito: Solo tiene la información, aqui le damos forma
function renderItem(item: CartItem): string {
  return `
    <div class="bg-blue-900 text-blue-100 rounded-xl shadow p-4 flex flex-col gap-2">
      <div class="text-4xl text-center"><img src="${item.game.cover}"></div>
      <h3 class="font-bold text-lg">${item.game.title}</h3>
      <span class="text-sm text-blue-300">${item.game.genre}</span>
      <div class="flex justify-between items-center mt-auto">
        <span class="font-bold text-green-600">$${item.game.price}</span>
        <span class="px-2 py-1 rounded-full font-bold text-blue-100">*</span>
        <span class="px-2 py-1 rounded-full font-bold text-blue-100">${item.quantity}</span>
        <span class="px-2 py-1 rounded-full font-bold text-blue-100">=</span>
        <span class="font-bold text-green-600">$${item.game.price * item.quantity}</span>
      </div>
      <button onclick="removeFromCart(${item.game.id})" class="w-fit px-4 py-2 font-bold rounded-full bg-red-800 hover:bg-red-600  cursor-pointer transition-colors text-red-100">Eliminar</button>
    </div>
  `
}

// Método para acceder al carrito de compras.
function swapView(): void {
  // Si estamos en el inventario, cambia al carrito de compras y vice versa.
  if (state.currentView == 'Inventory') {
    state.currentView = 'Cart'
  } else state.currentView = 'Inventory'

  render()
}
(window as any).swapView = swapView

// Método para obtener el costo total del carrito.
function getTotalCost(): number {
  let total = 0.00
  state.cart.forEach(item => {  // Pasamos por cada registro del carrito de compras...
    total += (item.game.price * item.quantity)  // ...y agregamos el total de cada copia del juego al total.
  })

  return total
}
(window as any).getTotalCost = getTotalCost

// TODO: Agregar botón de imprimir recibo (que será en formato PDF)
// Agregar async?
async function printToPdf(): void {
  const pdfDoc = await PDFDocument.create()
  const mainFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold)
  const timesRomanFont = await pdfDoc.embedFont(StandardFonts.TimesRoman)

  const page = pdfDoc.addPage()
  const { width, height } = page.getSize()
  // const fontSize = 30
  const posX = 50

  // INICIA HEADER
  page.drawText('I Video Love Games!', {
    x: posX,
    y: height - 3 * 30,
    size: 30,
    font: mainFont,
    color: rgb(0, 0, 0),
  })
  page.drawText('RECIBO DE COMPRA:', {
    x: posX,
    y: height - 6 * 20,
    size: 20,
    font: timesRomanFont,
    color: rgb(0, 0, 0),
  })
  page.drawLine({
    start: {
      x: posX,
      y: height - 5 * 25
    },
    end: {
      x: width - posX,
      y: height - 5 * 25
    }
  })

  page.drawText('TÍTULO', {
    x: posX,
    y: height - 8 * 20,
    size: 20,
    font: mainFont,
    color: rgb(0, 0, 0),
  })
  page.drawText('COSTO', {
    x: posX * 5,
    y: height - 8 * 20,
    size: 20,
    font: mainFont,
    color: rgb(0, 0, 0),
  })
  page.drawText('CANTIDAD', {
    x: posX * 7,
    y: height - 8 * 20,
    size: 20,
    font: mainFont,
    color: rgb(0, 0, 0),
  })
  page.drawText('TOTAL', {
    x: posX * 9.5,
    y: height - 8 * 20,
    size: 20,
    font: mainFont,
    color: rgb(0, 0, 0),
  })
  // TERMINA HEADER

  // INICIA CUERPO
  let posYItem = height - 10 * 18
  state.cart.forEach(item => {  // Pasamos por cada registro del carrito de compras...
    page.drawText(item.game.title, {  // Titulo
      x: posX,
      y: posYItem,
      size: 15,
      font: mainFont,
      color: rgb(0, 0, 0),
    })
    page.drawText("$"+ item.game.price, { // Monto individual
      x: posX * 5,
      y: posYItem,
      size: 15,
      font: timesRomanFont,
      color: rgb(0, 0, 0),
    })
    page.drawText(""+ item.quantity, { // Cantidad
      x: posX * 8,
      y: posYItem,
      size: 15,
      font: timesRomanFont,
      color: rgb(0, 0, 0),
    })
    page.drawText("$"+ (item.game.price * item.quantity), { // Monto Total
      x: posX * 9.5,
      y: posYItem,
      size: 15,
      font: timesRomanFont,
      color: rgb(0, 0, 0),
    })

    posYItem -= 20
  })
  // TERMINA CUERPO

  // INICIA FOOTER
  page.drawText('COSTO TOTAL:', {
    x: posX * 5,
    y: 3 * 20,
    size: 20,
    font: mainFont,
    color: rgb(0, 0, 0),
  })
  page.drawText("$"+ getTotalCost(), {
    x: posX * 9.5,
    y: 3 * 20,
    size: 20,
    font: mainFont,
    color: rgb(0, 0, 0),
  })
  // TERMINA FOOTER

  const pdfBytes = await pdfDoc.save()  // Guardamos el PDF...
  // Causamos una descarga en el navegador...
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = 'RECIBO_IVLG.pdf';
  link.click();

  URL.revokeObjectURL(url);
}
(window as any).printToPdf = printToPdf

// Método para agregar un juego al carrito de compras
function addToCart(gameId: number, inputId: string): void {  // No podemos sacar el valor numérico entrado en el HTML directamente, pero podemos sacarlo nosotros aquí mismo.
  // Buscamos el videojuego en el inventario en base a el id recibido.
  const game = state.inventory.find(vg => vg.id === gameId)

  // Si por alguna razón no lo encuentra...
  if (!game) {
    console.error("No se ha encontrado ese videojuego.")
  } else {
    const quantityInput = document.getElementById(inputId) as HTMLInputElement
    const quantity = parseInt(quantityInput.value)

    var gameAlreadyExists = false
    // Primero revisamos que no se haya agregado ya al carrito
    state.cart.forEach(item => {  // Pasamos por cada registro del carrito de compras...
      if (item.game === game) { // ...revisamos que el juego de cada entrada registrada sea el mismo que el que queremos agregar...
        gameAlreadyExists = true  // ...e indicamos que ya se agregó el juego previamente.
        // Notificamos del problema al usuario con un Toast
        // Muy seguramente hay mejor manera de hacer esto con menos repetición de código pero no me importa lol
        new Toast({
          position: "top-right",
          toastMsg: "Ya se ha agregado ese juego a tu carrito.",
          autoCloseTime: 4500,
          canClose: true,
          showProgress: true,
          pauseOnHover: true,
          pauseOnFocusLoss: true,
          type: "error",
          theme: "dark"
        })
      }
    })

    if (!gameAlreadyExists) {
      state.cart.push({game, quantity}) // Si no se ha agregado el mismo juego previamente, se crea un nuevo CartItem con game y quantity, y lo agrega al final de cart (nuestro carrito de compras)

      // Notificamos al usuario coon un Toast
      if (quantity == 1) {
        new Toast({
          position: "top-right",
          toastMsg: "Se ha agregado "+ quantity +" copia de "+ game.title+ " a tu carrito.",
          autoCloseTime: 4500,
          canClose: true,
          showProgress: true,
          pauseOnHover: true,
          pauseOnFocusLoss: true,
          type: "success",
          theme: "dark"
        })
      } else {
        new Toast({
          position: "top-right",
          toastMsg: "Se han agregado "+ quantity +" copias de "+ game.title+ " a tu carrito.",
          autoCloseTime: 4500,
          canClose: true,
          showProgress: true,
          pauseOnHover: true,
          pauseOnFocusLoss: true,
          type: "success",
          theme: "dark"
        })
      }

      // Guardamos en localStorage
      saveCartToStorage()
    }
  }
}
(window as any).addToCart = addToCart // Damos acceso a la función addToCart a los HTML escritos aqui.

function removeFromCart(gameId: number): void {
  // Buscamos dónde se ubica el elemento a remover de la lista del carrito de compras en base a el id recibido.
  let indice = -1
  let game
  for (let i = 0; i < state.cart.length; i++) {
    if (state.cart.at(i)?.game.id === gameId) {
      indice = i
      game = state.cart.at(i)?.game
    }
  }

  if (indice >= 0 && game) {  // Por si acaso de algún modo nos da una posición inválida o no se grabó el juego
    state.cart.splice(indice, 1)
    new Toast({
      position: "top-right",
      toastMsg: "Se ha removido el juego "+ game.title +" de tu carrito.",
      autoCloseTime: 4500,
      canClose: true,
      showProgress: true,
      pauseOnHover: true,
      pauseOnFocusLoss: true,
      type: "info",
      theme: "dark"
    })

    // Guardamos en localStorage
    saveCartToStorage()

    render()
  }
}
(window as any).removeFromCart = removeFromCart;

// Variable de control para no pisar el encabezado infinitamente
let headerRendered = false;
function render() {
  // Construye el layout SOLO UNA VEZ si no existe ya.
  if(!headerRendered) {
    // Si no se ha construido el header ya...
    const headerHTML = document.querySelector<HTMLDivElement>('#header')
    if (headerHTML) {
      headerHTML.innerHTML = `
        <div class="bg-gray-800 text-gray-200 p-8">
          <div class="max-w-6xl mx-auto">
            <h1 class="text-4xl font-bold text-center mb-8">🎮 I Video Love Games! 🎮</h1>

            <button onclick="swapView()" class="w-full p-3 mb-4 font-bold rounded-full text-black bg-gray-50 hover:bg-gray-400 cursor-pointer transition-colors">Cambiar Vista</button>
          </div>
        </div>
      `
      headerRendered = true // Para no volver a hacer render del header una y otra vez.
    }
  }
    
  if (state.currentView === 'Inventory') {
    // Vista de Inventario
    if (!document.querySelector('#search-input')) {
      document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
        <div class="bg-gray-800 text-gray-200 p-8 min-h-screen">
          <div class="mb-6 flex gap-4">
            <input
              type="text"
              placeholder="Buscar juegos..."
              class="flex-1 px-4 py-2 rounded-lg border border-gray-300"
              id="search-input"
            />
            <select id="genre-select" class="px-4 py-2 rounded-lg border border-gray-300">
              <option value="All">Todos los géneros</option>
              <option value="Action">Action</option>
              <option value="RPG">RPG</option>
              <option value="Strategy">Strategy</option>
              <option value="Sports">Sports</>
              <option value="Horror">Horror</option>
              <option value="Adventure">Adventure</option>
            </select>
          </div>
                
          <div class="mb-6 flex gap-4">
            <div id="game-container" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <!-- Ya no usamos este espacio, lo creamos una vez y actualizamos solo éste elemento cada vez que se llame render() -->
            </div>
          </div>
        </div>
      `
      // Juntamos los Listeners SOLO UNA VEZ
      setupEventListeners()
    }

    // Sincronizar inputs si ya existen en el DOM
    const genreSelect = document.getElementById('genre-select') as HTMLSelectElement;
    if (genreSelect) genreSelect.value = state.selectedGenre;

    const searchInput = document.getElementById('search-input') as HTMLInputElement;
    if (searchInput) searchInput.value = state.searchQuery;

    // Establecemos las variables para ajustar qué tarjetas aparecen en la sección de juegos
    let filtered = filterByGenre(state.inventory, state.selectedGenre)
    filtered = searchGames(filtered, state.searchQuery)
    
    const cardsHTML = filtered.map(renderCard).join('')
    document.getElementById('game-container')!.innerHTML = cardsHTML;
  } else {
    // Vista de Carrito de Compras
    document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
        <div class="bg-gray-800 text-gray-200 p-8 min-h-screen">
          <div class="mb-6 flex gap-4">
            ${state.cart.length > 0 ? `
              <button onclick="printToPdf()" class="w-full p-3 mb-4 font-bold rounded-full text-red-800 bg-red-50 hover:bg-red-200 cursor-pointer transition-colors">Imprimir a PDF</button>
            ` : ''}
          </div>

          <div class="mb-6 flex gap-4">
            <div id="item-container" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <!-- Ya no usamos este espacio, lo creamos una vez y actualizamos solo éste elemento cada vez que se llame render() -->
            </div>
          </div>
        </div>

        <div class="bg-gray-800 text-gray-200 p-8">
          <div class="max-w-6xl mx-auto">
            <h2 class="text-4xl text-center mb-8">Costo total: $${getTotalCost()}</h2>
          </div>
        </div>
      `

    const itemsHTML = state.cart.map(renderItem).join('')
    document.getElementById('item-container')!.innerHTML = itemsHTML;
  }
}


// Me rendí y tuve que pedir ayuda a Google Gemini...
// Guardamos los elementos del documento como variable para hacer ajustes a los valores del elemento DESPUÉS de injectar el HTML
const genreSelect = document.getElementById('genre-select') as HTMLSelectElement;
if (genreSelect) {
  genreSelect.value = state.selectedGenre;  // Sincroniza la interfáz a los datos
}

const searchInput = document.getElementById('search-input') as HTMLInputElement;
if (searchInput) {
  searchInput.value = state.searchQuery;
}


// Event listeners: Cuando se hace cierto ajuste al valor del elemento de HTML, ejecutamos estos
function setupEventListeners() {
  document.getElementById('search-input')?.addEventListener('input', (e) => {
    state.searchQuery = (e.target as HTMLInputElement).value
    render()
  })
  
  document.getElementById('genre-select')?.addEventListener('change', (e) => {
    state.selectedGenre = (e.target as HTMLSelectElement).value as any
    render()
  })
}


// Ejecución inicial
render()