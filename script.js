// @ts-nocheck

const container = document.querySelector(".container");
const carta = document.querySelector(".carta");
const pagarProduct = document.querySelector(".pagarProduct");
const vacio = document.querySelector(".vacio");
const increment =
  '<svg class="increment" xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10"><path fill="#fff" d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z"/></svg>';
const decrement =
  '<svg class="decrement" xmlns="http://www.w3.org/2000/svg" width="10" height="2" fill="none" viewBox="0 0 10 2"><path fill="#fff" d="M0 .375h10v1.25H0V.375Z"/></svg>';

const carrito =
  '<svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" fill="none" viewBox="0 0 21 20"><g fill="#C73B0F" clip-path="url(#a)"><path d="M6.583 18.75a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM15.334 18.75a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM3.446 1.752a.625.625 0 0 0-.613-.502h-2.5V2.5h1.988l2.4 11.998a.625.625 0 0 0 .612.502h11.25v-1.25H5.847l-.5-2.5h11.238a.625.625 0 0 0 .61-.49l1.417-6.385h-1.28L16.083 10H5.096l-1.65-8.248Z"/><path d="M11.584 3.75v-2.5h-1.25v2.5h-2.5V5h2.5v2.5h1.25V5h2.5V3.75h-2.5Z"/></g><defs><clipPath id="a"><path fill="#fff" d="M.333 0h20v20h-20z"/></clipPath></defs></svg>';

fetch("data.json")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((element) => {
      let state = {
        contador: element.contador,
        activo: false
      };

      const productContainer = document.createElement("div");
      productContainer.classList.add("producContainer");

      const productEncabezado = document.createElement("div");
      productEncabezado.classList.add("productEncabezado");

      const productBajo = document.createElement("div");
      productBajo.classList.add("productBajo");

      const imagen = document.createElement("img");
      imagen.src = element.image.desktop;
      imagen.classList.add("imagen");

      const button = document.createElement("button");
      button.classList.add("button");
      button.innerHTML = `${carrito} Add to Card`;

      const category = document.createElement("p");
      category.classList.add("category");
      category.textContent = element.category;

      const productos = document.createElement("span");
      productos.classList.add("productos");
      productos.textContent = element.name;

      const price = document.createElement("span");
      price.classList.add("price");
      price.textContent = element.price.toFixed(2);

      carta?.appendChild(productContainer);
      productContainer.appendChild(productEncabezado);
      productContainer.appendChild(productBajo);
      productEncabezado.appendChild(imagen);
      productEncabezado.appendChild(button);
      productBajo.appendChild(category);
      productBajo.appendChild(productos);
      productBajo.appendChild(price);

      button.addEventListener("click", () => {
        cambioEstado(button, state, imagen, element);
      });
    });
  });

let carritoGlobal = [];

function cambioEstado(button, state, imagen, element) {
  if (!state.activo) {
    state.activo = true;
    imagen.style.outline = "1px solid red";

    button.classList.add("activo");
    button.innerHTML = `
      ${decrement}
      <span class="contador">${state.contador}</span>
      ${increment}
    `;

    state.element = element;
    carritoGlobal.push(state);

    productosCarro(element, state);
    actualizarTitulo();

    const btnDecrement = button.querySelector(".decrement");
    const btnIncrement = button.querySelector(".increment");
    const contadorSpan = button.querySelector(".contador");

    btnDecrement.addEventListener("click", (e) => {
      e.stopPropagation();
      state.contador--;

      if (state.produ) {
        actualizarLineaCarro(state, element);
      }

      if (state.contador <= 0) {
        state.activo = false;
        state.contador = 1;
        button.classList.remove("activo");
        button.innerHTML = `${carrito} Add to Cart`;
        imagen.style.outline = "none";

        carritoGlobal = carritoGlobal.filter((p) => p !== state);
        state.produ?.remove();
        actualizarTitulo();
        return;
      }

      contadorSpan.textContent = state.contador;
      actualizarTitulo();
    });

    btnIncrement.addEventListener("click", (e) => {
      e.stopPropagation();
      state.contador++;
      contadorSpan.textContent = state.contador;

      if (state.produ) {
        actualizarLineaCarro(state, element);
      }

      actualizarTitulo();
    });
  }
}

function actualizarTitulo() {
  if (!pagarProduct) return;

  let YouCard = pagarProduct.querySelector(".you-card");
  if (!YouCard) {
    YouCard = document.createElement("h2");
    YouCard.classList.add("you-card");
    pagarProduct.appendChild(YouCard);
  }

  const total = carritoGlobal.reduce((sum, p) => sum + p.contador, 0);
  YouCard.textContent = `You-Card(${total})`;

  if (vacio) {
    vacio.style.display = total === 0 ? "block" : "none";
  }
}

function productosCarro(element, state) {
  const produ = document.createElement("div");
  produ.classList.add("produ");

  produ.innerHTML = `
    <span class="element-name">${element.name}</span> 
    ${state.contador}x @${element.price.toFixed(2)} $${(state.contador * element.price).toFixed(2)}</span>
  `;

  pagarProduct?.append(produ);
  state.produ = produ;
}

function actualizarLineaCarro(state, element) {
  state.produ.innerHTML = `
    <span class="element-name">${element.name}</span> 
    ${state.contador}x @${element.price.toFixed(2)} $${(state.contador * element.price).toFixed(2)}
  `;
}

function restar() {

}