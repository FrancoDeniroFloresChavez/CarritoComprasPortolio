// @ts-nocheck
// 1. array global
let productosTotal = [];

const m = (m) => document.querySelector(m)
const c = (c) => document.createElement(c)

const Modal = m(".Modal")
const Confirmar = m(".confirmar")
Confirmar.style.display = "none"
const filtro = m(".filtro")
const ConfirmarModal = m(".ConfirmarModal")
const confirtext = m(".confirText")
confirtext.style.display = "none"
const productosElement = m(".productosElement")
const TotalProductos = document.querySelector(".TotalProductos")
TotalProductos.classList.add("TotalPrice")
const container = document.querySelector(".container");
const TotalModal = m(".TotalModal")
const svgText = m(".svgText")
TotalModal.classList.add("TotalPriceModal")
TotalModal
const carta = document.querySelector(".carta");
const pagarProduct = document.querySelector(".pagarProduct");
const vacio = document.querySelector(".vacio");
const increment =
  '<svg class="increment" xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10"><path fill="#fff" d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z"/></svg>';
const decrement =
  '<svg class="decrement" xmlns="http://www.w3.org/2000/svg" width="10" height="2" fill="none" viewBox="0 0 10 2"><path fill="#fff" d="M0 .375h10v1.25H0V.375Z"/></svg>';

const carrito =
  '<svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" fill="none" viewBox="0 0 21 20"><g fill="#C73B0F" clip-path="url(#a)"><path d="M6.583 18.75a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM15.334 18.75a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM3.446 1.752a.625.625 0 0 0-.613-.502h-2.5V2.5h1.988l2.4 11.998a.625.625 0 0 0 .612.502h11.25v-1.25H5.847l-.5-2.5h11.238a.625.625 0 0 0 .61-.49l1.417-6.385h-1.28L16.083 10H5.096l-1.65-8.248Z"/><path d="M11.584 3.75v-2.5h-1.25v2.5h-2.5V5h2.5v2.5h1.25V5h2.5V3.75h-2.5Z"/></g><defs><clipPath id="a"><path fill="#fff" d="M.333 0h20v20h-20z"/></clipPath></defs></svg>';

const Eliminar = '<svg class="Eliminar" xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10"><path fill="#CAAFA7" d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z"/></svg>'
let Carrito = `${carrito} Add to Card`
fetch("data.json")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((element) => {
      element.contador = 0;

      productosTotal.push(element);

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
      button.innerHTML = Carrito;
      button.state = false


      console.log(element)



      const category = document.createElement("p");
      category.classList.add("category");
      category.textContent = element.category;

      const productos = document.createElement("span");
      productos.classList.add("productos");
      productos.textContent = element.name;

      const price = document.createElement("span");
      price.classList.add("price");
      price.textContent = element.price.toFixed(2);

      clickButton(button, element, imagen);

      carta?.appendChild(productContainer);
      productContainer.appendChild(productEncabezado);
      productContainer.appendChild(productBajo);
      productEncabezado.appendChild(imagen);
      productEncabezado.appendChild(button);
      productBajo.appendChild(category);
      productBajo.appendChild(productos);
      productBajo.appendChild(price);
      ;
    })


  });









function clickButton(button, element, imagen) {
  button.addEventListener("click", () => {
    element.button = button;
    element.imagen = imagen;

    cerrarModal(ConfirmarModal, Modal, element)
    modal(Confirmar, Modal, ConfirmarModal)
    Confirmar.style.display = "block"
    confirtext.style.display = "block"
    TotalProductos.style.display = "flex"

    console.log(element.contador)
    if (!button.state) {
      vacio.style.display = "none"
      svgText.style.display = "none"
      element.contador++
      button.state = true   // ← Faltaba ESTO 🔥🔥🔥
      button.innerHTML = `
      ${decrement}
      <span class="contador">${element.contador}</span>
      ${increment}
    `;

      if (!carritoGlobal.includes(element)) {
        carritoGlobal.push(element);
      }
      console.log(carritoProductos)

      imagen.style.outline = "2px solid red"
      button.classList.add("activo")
      console.log(button.state)
      actualizarLineaCarro(element)
      sumaTotal(element)

      actualizarYouCart(element)
      productosCarrito(element)
      const btnDecrement = button.querySelector(".decrement"); // solo dentro del botón
      const btnIncrement = button.querySelector(".increment"); // solo dentro del botón
      const spanContador = button.querySelector(".contador");

      console.log(carritoProductos)

      btnDecrement.addEventListener("click", (e) => {
        let youCard = document.querySelector(".you-card")
        e.stopPropagation()

        if (element.contador > 1) {
          element.contador--
          spanContador.textContent = element.contador; // <---- SOLO CAMBIAS EL TEXTO
          actualizarLineaCarro(element)
          sumaTotal()
          actualizarYouCart(element)
          console.log(element.contador)

        } else {

          element.contador = 0
          spanContador.textContent = element.contador; // <---- SOLO CAMBIAS EL TEXTO
          button.state = false
          imagen.style.outline = "none"
          button.classList.remove("activo")
          button.innerHTML = Carrito;
          carritoGlobal = carritoGlobal.filter(item => item !== element);

          sumaTotal()
          element.domCarrito.remove()
          actualizarYouCart(element)
          console.log(element.contador)
          if (carritoGlobal.length === 0) {
            Confirmar.style.display = "none";
            confirtext.style.display = "none";
            TotalProductos.style.display = "none";
            svgText.style.display = "block"

          }

        }

      })

      btnIncrement.addEventListener("click", (e) => {
        e.stopPropagation()
        element.contador++
        spanContador.textContent = element.contador; // <---- SOLO CAMBIAS EL TEXTO
        actualizarYouCart(element)
        actualizarLineaCarro(element)
        sumaTotal()
        console.log(button.innerHTML)


      })


    }
  })
}
let carritoGlobal = [];

function actualizarYouCart(element) {
  let total = carritoGlobal.reduce((suma, item) => suma + item.contador, 0);
  if (total === 0) {
    vacio.style.display = "block"
  }
  let youCard = document.querySelector(".you-card")
  youCard.innerHTML = `You-Card(${total})`

}

let carritoProductos = [];
function productosCarrito(element) {
  const productoCarro = document.createElement("div");
  productoCarro.classList.add("productoCarro");
  productoCarro.innerHTML = `
    <span class="element-name">${element.name}</span> 
    <div class="containerProductos"> 



    <div class="productoValores">
   <span class="productoContador"> ${element.contador}x </span> 
      <span class="productoPrice">  @${element.price.toFixed(2)} </span> 
    <span class="productoTotal">  $${(element.contador * element.price).toFixed(2)} </span> 
    </div>


    <span class="buttonEliminar">
    ${Eliminar}
    </span>
    </div>
  `;
  sumaTotal()

  carritoProductos.push(productoCarro)
  element.domCarrito = productoCarro;  // ✔ GUARDAMOS EL DIV EN EL ELEMENTO
  pagarProduct.append(productoCarro);    // ✔️ Apendeas SOLO el div
  EliminarProduct(element, productoCarro);
  console.log(carritoProductos)
  console.log(productoCarro)
}

function actualizarLineaCarro(element) {
  if (!element.domCarrito) return; // aún no existe, no actualizar

  element.domCarrito.querySelector(".productoContador").textContent =
    `${element.contador}x`;

  element.domCarrito.querySelector(".productoTotal").textContent =
    `$${(element.contador * element.price).toFixed(2)}`;
}



function sumaTotal() {
  let total = carritoGlobal.filter(item => item.contador > 0)
    .reduce((sum, item) => sum + item.contador * item.price, 0);
  TotalProductos.innerHTML = `<p> Total:</p>     <p> $${total.toFixed(2)} </p>`;
  TotalModal.innerHTML = `<p> Order-Total:</p>     <p> $${total.toFixed(2)} </p>`;  // ← PARA EL MODAL

}
function EliminarProduct(element, productoCarro, button) {
  const btnEliminar = productoCarro.querySelector(".Eliminar");
  btnEliminar.addEventListener("click", () => {
    // Eliminar del array global
    carritoGlobal = carritoGlobal.filter(item => item !== element);
    element.button.state = false;
    element.button.innerHTML = Carrito;
    element.button.classList.remove("activo");
    element.imagen.style.outline = "none"
    console.log(element);

    // Reseteamos contador y eliminamos del DOM
    element.contador = 0;
    productoCarro.remove();

    // Actualizamos total y You-Card
    sumaTotal();
    actualizarYouCart();
    if (carritoGlobal.length === 0) {
      Confirmar.style.display = "none"
      confirtext.style.display = "none"
      TotalProductos.style.display = "none"
      svgText.style.display = "block"
    }



  });
}

function modal(Confirmar, Modal) {
  Confirmar.addEventListener("click", () => {
    Modal.style.display = "block";
    productosElement.innerHTML = "";
    carritoGlobal.forEach(element => {
      productosElement.innerHTML += `
        <div class="productLine">
        <div>
          <img src="${element.image.desktop}" class="imageModal">
        </div>

        <div class="productBox">        
          <p class="elementName">${element.name}</p>
          <div class="titlebox">
            <p class="elementContador">${element.contador}x</p>
            <p class="elementPrice">@${element.price.toFixed(2)}</p>
          </div>
        </div>

        <p class="totalpricemodal">$${(element.contador * element.price).toFixed(2)}</p>
          </div>

      `;
    });
    filtro.style.filter = "blur(5px)";

    sumaTotal()

  });
}


function cerrarModal(ConfirmarModal, Modal, element) {
  ConfirmarModal.addEventListener("click", () => {
    Modal.style.display = "none"
    element.contador = 0
    element.button.state = false;
    carritoGlobal = carritoGlobal.filter(item => item !== element);

    element.domCarrito.remove()
    element.button.innerHTML = Carrito;
    element.button.classList.remove("activo");
    element.imagen.style.outline = "none";

    filtro.style.filter = "blur(0px)";



    sumaTotal();
    actualizarYouCart();

    TotalProductos.style.display = "none"
    Confirmar.style.display = "none"
    confirtext.style.display = "none"
    svgText.style.display = "block"

  })
}
