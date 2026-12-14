//================== Nombre: Paula Ramírez Martínez ===================//
//================ Asignatura: Prog. y diseño de aplicaciones==========//

//Este archivo contiene el código de Javascript del
//proyecto Pau boutique, que es una desarrollo web
//para venta de prodctos de belleza
const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.getElementById('carouselPrev');
const nextButton = document.getElementById('carouselNext');
const dotsContainer = document.getElementById('carouselDots');




let currentSlide = 0;
let autoPlay;


slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");


    if (index === 0) {
        dot.classList.add("active");
    }


    dot.addEventListener("click", () => {
        currentSlide = index;
        updateCarousel();
        restartAutoPlay();
    });


    dotsContainer.appendChild(dot);
});


const dots = document.querySelectorAll(".carousel-dot");


function updateCarousel() {
    carouselTrack.style.transform =  `translateX(-${currentSlide * 100}%)`;


    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide) ;

});
}


function nextSlide() {
    currentSlide++;


    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }


    updateCarousel();
}


function previousSlide() {
    currentSlide--;


    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }


    updateCarousel();
}


nextButton.addEventListener("click", () => {
    nextSlide();
    restartAutoPlay();
});


prevButton.addEventListener("click", () => {
    previousSlide();
    restartAutoPlay();
});


function startAutoPlay() {
    autoPlay = setInterval(nextSlide, 4000);
}


function restartAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
}


startAutoPlay();

//Clasidicador de productos//
const productosPauBoutique = [
    {
      id: 1,
      nombre: "Elf",
      categoria: "Maquillaje",
      image:"img/foto1.JPG",
      etiqueta: "Glow Reviver",
      descripcion: "Destellos brillantes que hacen resaltar tus labios.",
      precio: 190
    },
    {
      id: 2,
      nombre: "Kiko",
      categoria: "Maquillaje",
      image:"img/foto2.JPG",
      etiqueta: "hydra lip gloss",
      descripcion: "Un toque dulce y femenino para tus labios.",
      precio: 185
    },
    {
      id: 3,
      nombre: "Rhode",
      categoria: "Maquillaje",
      image:"img/foto3.JPG",
      etiqueta: " lip tint",
      descripcion: "Suavidad y brillo para unos labios irresistibles.",
      precio: 115
    },
    {
      id: 4,
      nombre: "Glow Recipe",
      categoria: "Maquillaje",
      image:"img/foto4.JPG",
      etiqueta: "skincare",
      descripcion: "Hidratación y cuidado para una piel radiante.",
      precio: 350
    },
    {
      id: 5,
      nombre: "Gisou",
      categoria: "Maquillaje",
      image:"img/foto5.jpg",
      etiqueta: "lip oil",
      descripcion: "Brillo natural para unos labios frescos y luminosos.",
      precio: 230
    },
    {
      id: 6,
      nombre: "Dior",
      categoria: "Maquillaje",
      image:"img/foto6.jpg",
      etiqueta: "addict lip",
      descripcion: "Un acabado ultra brillante que roba miradas.",
      precio: 800
    },
    {
      id: 7,
      nombre: "Gisou",
      categoria: "Cabello",
      image:"img/foto7.JPG",
      etiqueta: "honey gloss",
      descripcion: "Suavidad, hidratación y brillo en cada aplicación.",
      precio: 400
    },
    {
      id: 8,
      nombre: "Kerastase",
      categoria: "Cabello",
      image:"img/foto8.jpeg",
      etiqueta: "genesis",
      descripcion: "Dale nueva vida a tu cabello con este combo especial.",
      precio: 1500
    },
    {
      id: 9,
      nombre: "Dyson",
      categoria: "Cabello",
      image:"img/foto9.jpeg",
      etiqueta: "Kit Dyson para cabello:",
      descripcion: "Seca, moldea y estiliza tu cabello con facilidad.",
      precio: 2300
    },
    {
      id: 10,
      nombre: "Pinzas",
      categoria: "Cabello",
      image:"img/foto10.JPG",
      etiqueta: "pinzas de cabello",
      descripcion: "el accesorio perfecto para darle estilo a cualquier peinado.",
      precio: 70
    },
    {
      id: 11,
      nombre: "Herbal Essences ",
      categoria: "Cabello",
      image:"img/foto11.jpeg",
      etiqueta: "combo herbal essences",
      descripcion: "Cuidado y nutrición para un cabello saludable.",
      precio: 300
    },
    {
      id: 12,
      nombre: "Pinzas de flores",
      categoria: "Cabello",
      image:"img/foto12.jpeg",
      etiqueta: "pinzas de flores",
      descripcion: "Sujeta tu cabello con estilo y dale un toque lindo a tus looks diarios.",
      precio: 50
    },
    {
      id: 13,
      nombre: "Bufanda",
      categoria: "Ropa",
      image:"img/foto13.JPG",
      etiqueta: "bufanda",
      descripcion: "Un accesorio suave y lindo para complementar tus outfits.",
      precio: 150
    },
    {
      id: 14,
      nombre: "Top rosa",
      categoria: "Ropa",
      image:"img/foto14.JPG",
      etiqueta: "top rosa",
      descripcion: "Un top cómodo y estiloso para complementar tus outfits.",
      precio: 200
    },
     {
      id: 15,
      nombre: "Top amarillo",
      categoria: "Ropa",
      image:"img/foto15.JPG",
      etiqueta: "top amarillo",
      descripcion: "El básico perfecto para crear looks cómodos y en tendencia.",
      precio: 200
    },
     {
      id: 16,
      nombre: "Tenis",
      categoria: "Ropa",
      image:"img/foto16.JPG",
      etiqueta: "tenis",
      descripcion: "Calzado cómodo y estiloso para cualquier ocasión.",
      precio: 500
    },
     {
      id: 17,
      nombre: "Ugg",
      categoria: "Ropa",
      image:"img/foto17.JPG",
      etiqueta: "botas ugg",
      descripcion: "Comodidad, calidez y estilo para lucir increíble.",
      precio: 800
    },
    {
      id: 18,
      nombre: "Stanley",
      categoria: "Ropa",
      image:"img/foto18.jpeg",
      etiqueta: "termo stanley",
      descripcion: "Mantén tus bebidas a la temperatura ideal con estilo y practicidad.",
      precio: 600
    },
];

const gridProductos = document.getElementById("latona-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");
const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-latona");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");
const STORAGE_KEY_COMPRAS = "pau-boutique-compras";
const formatoPrecio = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0
});

let carrito = [];
let categoriaActual = "todos";

function normalizarCategoria(categoria) {
  const categoriaNormalizada = categoria.trim().toLocaleLowerCase("es");
  return categoriaNormalizada === "ropa"
    ? "ropa y accesorios"
    : categoriaNormalizada;
}

function renderizarProductos(categoria = categoriaActual) {
  if (!gridProductos) return;

  const productosFiltrados = productosPauBoutique.filter(
    (producto) =>
      categoria === "todos" ||
      normalizarCategoria(producto.categoria) === categoria
  );

  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML =
      '<p class="cart-empty">No hay productos disponibles en esta categoría.</p>';
    return;
  }

  gridProductos.innerHTML = productosFiltrados
    .map(
      (producto) => `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${producto.image}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">${formatoPrecio.format(producto.precio)}</span>
              <button class="btn-add-cart" type="button" data-product-id="${producto.id}">
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((otroBoton) => {
      const seleccionado = otroBoton === boton;
      otroBoton.classList.toggle("is-active", seleccionado);
      otroBoton.setAttribute("aria-selected", String(seleccionado));
    });

    categoriaActual = boton.dataset.category || "todos";
    renderizarProductos();
  });
});

function abrirCarrito() {
  if (!cartDrawer || !cartBackdrop) return;

  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
  document.body.classList.add("cart-open");
  cartClose?.focus();
}

function cerrarCarrito() {
  if (!cartDrawer || !cartBackdrop) return;

  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
  document.body.classList.remove("cart-open");
  cartTrigger?.focus();
}

function agregarAlCarrito(idProducto) {
  const producto = productosPauBoutique.find(
    (item) => item.id === Number(idProducto)
  );
  if (!producto) return;

  const existente = carrito.find((item) => item.id === producto.id);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  actualizarCarritoUI();
  abrirCarrito();
}

function cambiarCantidad(idProducto, cambio) {
  const item = carrito.find((producto) => producto.id === Number(idProducto));
  if (!item) return;

  item.cantidad += cambio;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }

  actualizarCarritoUI();
}

function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== Number(idProducto));
  actualizarCarritoUI();
}

function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce(
    (total, item) => total + item.cantidad,
    0
  );
  const totalPrecio = carrito.reduce(
    (total, item) => total + item.precio * item.cantidad,
    0
  );

  if (cartCount) cartCount.textContent = String(totalUnidades);
  if (cartTotal) cartTotal.textContent = formatoPrecio.format(totalPrecio);
  if (cartClear) cartClear.disabled = carrito.length === 0;
  if (cartCheckout) cartCheckout.disabled = carrito.length === 0;
  if (!cartItemsContainer) return;

  if (carrito.length === 0) {
    cartItemsContainer.innerHTML =
      '<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el catálogo.</p>';
    return;
  }

  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
        <article class="cart-item">
          <img class="cart-item__thumb" src="${item.image}" alt="${item.nombre}" />
          <div class="cart-item__info">
            <h3>${item.nombre}</h3>
            <p>${formatoPrecio.format(item.precio)} c/u</p>
            <p>Subtotal: ${formatoPrecio.format(item.precio * item.cantidad)}</p>
          </div>
          <div class="cart-item__controls">
            <button class="qty-btn" type="button" data-action="decrease" data-product-id="${item.id}" aria-label="Disminuir cantidad de ${item.nombre}">−</button>
            <span aria-label="Cantidad">${item.cantidad}</span>
            <button class="qty-btn" type="button" data-action="increase" data-product-id="${item.id}" aria-label="Aumentar cantidad de ${item.nombre}">+</button>
            <button class="cart-remove-btn" type="button" data-action="remove" data-product-id="${item.id}" aria-label="Eliminar ${item.nombre} del carrito">
              <i class="fa-solid fa-trash" aria-hidden="true"></i>
            </button>
          </div>
        </article>
      `
    )
    .join("");
}

function registrarCompra() {
  if (carrito.length === 0) return;

  const total = carrito.reduce(
    (acumulado, item) => acumulado + item.precio * item.cantidad,
    0
  );
  const compra = {
    folio: `PB-${Date.now()}`,
    fecha: new Date().toISOString(),
    productos: carrito.map(({ id, nombre, precio, cantidad }) => ({
      id,
      nombre,
      precio,
      cantidad
    })),
    total
  };

  try {
    const comprasGuardadas = JSON.parse(
      localStorage.getItem(STORAGE_KEY_COMPRAS) || "[]"
    );
    if (!Array.isArray(comprasGuardadas)) {
      throw new Error("El registro guardado no tiene el formato esperado.");
    }

    comprasGuardadas.push(compra);
    localStorage.setItem(
      STORAGE_KEY_COMPRAS,
      JSON.stringify(comprasGuardadas)
    );
  } catch (error) {
    console.error("No se pudo registrar la compra en este navegador.", error);
    alert("No se pudo registrar la compra. Tu carrito se conserva; inténtalo de nuevo.");
    return;
  }

  alert(
    `¡Gracias por tu compra en Pau Boutique!\nFolio: ${compra.folio}\nTotal: ${formatoPrecio.format(total)}`
  );
  carrito = [];
  actualizarCarritoUI();
  cerrarCarrito();
}

gridProductos?.addEventListener("click", (evento) => {
  const boton = evento.target.closest("[data-product-id]");
  if (boton) agregarAlCarrito(boton.dataset.productId);
});

cartItemsContainer?.addEventListener("click", (evento) => {
  const boton = evento.target.closest("[data-action]");
  if (!boton) return;

  const idProducto = boton.dataset.productId;
  if (boton.dataset.action === "increase") cambiarCantidad(idProducto, 1);
  if (boton.dataset.action === "decrease") cambiarCantidad(idProducto, -1);
  if (boton.dataset.action === "remove") eliminarDelCarrito(idProducto);
});

cartTrigger?.addEventListener("click", abrirCarrito);
cartClose?.addEventListener("click", cerrarCarrito);
cartBackdrop?.addEventListener("click", cerrarCarrito);
cartClear?.addEventListener("click", () => {
  carrito = [];
  actualizarCarritoUI();
});
cartCheckout?.addEventListener("click", registrarCompra);

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && cartDrawer?.classList.contains("is-open")) {
    cerrarCarrito();
  }
});

renderizarProductos();
actualizarCarritoUI();
