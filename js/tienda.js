// =============================================================
// elizTienda: el catalogo, los filtros, el buscador y el carrito
// Los productos viven en un arreglo; un bucle escribe una
// tarjeta por producto en la pagina. Sin var: solo const y let.
// =============================================================

// --- CONSTANTES: valores que no cambian ---
// Tarifa de la factura del EA1: 960,34 COP por kWh
const TARIFA = 960.34;
// Dias de un mes: para pasar el ahorro de un dia al de un mes
const DIAS_MES = 30;

// --- ARREGLO DE OBJETOS LITERALES: los productos ---
// [ ] = arreglo (una lista). { } = objeto (datos con nombre: propiedad: valor)
// wattsAntes   = potencia del equipo VIEJO que se reemplaza (W)
// wattsDespues = potencia del equipo NUEVO (W)
// horasDia     = horas de uso al dia
const productos = [
    { id: 1, nombre: "Bombillo LED 9 W", categoria: "iluminacion", precio: 8900,
      wattsAntes: 60, wattsDespues: 9, horasDia: 5 },
    { id: 2, nombre: "Panel LED 18 W", categoria: "iluminacion", precio: 35000,
      wattsAntes: 40, wattsDespues: 18, horasDia: 8 },
    { id: 3, nombre: "Reflector LED 50 W", categoria: "iluminacion", precio: 59000,
      wattsAntes: 250, wattsDespues: 50, horasDia: 6 },
    { id: 4, nombre: "Nevera eficiente", categoria: "electrodomesticos", precio: 1890000,
      wattsAntes: 80, wattsDespues: 51, horasDia: 24 },
    { id: 5, nombre: "Ventilador de torre de 45 W", categoria: "electrodomesticos", precio: 320000,
      wattsAntes: 75, wattsDespues: 45, horasDia: 12 },
    { id: 6, nombre: "Aire acondicionado inverter", categoria: "electrodomesticos", precio: 2100000,
      wattsAntes: 1400, wattsDespues: 900, horasDia: 6 },
    { id: 7, nombre: "Calentador solar de agua", categoria: "solar", precio: 1200000,
      wattsAntes: 3500, wattsDespues: 0, horasDia: 0.5 },
    { id: 8, nombre: "Kit de panel solar 550 W", categoria: "solar", precio: 2400000,
      wattsAntes: 550, wattsDespues: 0, horasDia: 4.5 }
];

// --- ESTADO: lo que el usuario va eligiendo. let, porque cambia ---
let carrito = [];              // los productos que se han agregado
let categoriaActual = "todas"; // el filtro elegido
let textoBusqueda = "";        // lo que se escribe en el buscador

// --- FUNCIONES DE CALCULO ---

// ahorroKwhMes: kWh que ahorra un producto en un mes.
// Ejemplo con el bombillo: (60 - 9) x 5 x 30 / 1000 = 7,65 kWh
function ahorroKwhMes(producto) {
    return (producto.wattsAntes - producto.wattsDespues) * producto.horasDia * DIAS_MES / 1000;
}

// ahorroPesosMes: pesos que ahorra un producto en un mes.
// Ejemplo con el bombillo: 7,65 kWh x 960,34 = 7.347 pesos
function ahorroPesosMes(producto) {
    return ahorroKwhMes(producto) * TARIFA;
}

// pesos: escribe un numero como plata colombiana. Ejemplo: pesos(8900) -> "$8.900"
function pesos(valor) {
    return "$" + Math.round(valor).toLocaleString("es-CO");
}

// nombreCategoria: el nombre de la categoria para mostrar, con tilde.
function nombreCategoria(categoria) {
    // CONDICIONAL: if = "si"; else if = "si no, si"; else = "si no". === compara exactamente
    if (categoria === "iluminacion") {
        return "Iluminación";
    } else if (categoria === "electrodomesticos") {
        return "Electrodomésticos";
    } else if (categoria === "solar") {
        return "Energía solar";
    } else {
        return "Otra";
    }
}

// --- FILTROS Y BUSCADOR ---

// filtrarProductos: devuelve los productos que cumplen el filtro Y el buscador.
function filtrarProductos() {
    // let: la lista se va llenando en el bucle
    let resultado = [];

    for (const producto of productos) {
        // CONDICIONAL: ¿el producto es de la categoria elegida? ("todas" muestra todas)
        const cumpleCategoria = categoriaActual === "todas" || producto.categoria === categoriaActual;
        // ¿el nombre contiene lo que se escribio? toLowerCase: sin importar mayusculas
        const cumpleBusqueda = producto.nombre.toLowerCase().includes(textoBusqueda.toLowerCase());

        // Si cumple las dos, se agrega a la lista
        if (cumpleCategoria && cumpleBusqueda) {
            resultado.push(producto);
        }
    }
    return resultado;
}

// actualizarCatalogo: vuelve a dibujar el catalogo con lo que cumple los filtros
function actualizarCatalogo() {
    mostrarProductos(filtrarProductos());
}

// --- DOM: escribir las tarjetas en la pagina ---

// mostrarProductos: escribe en la pagina una tarjeta por cada producto de la lista.
function mostrarProductos(lista) {
    // querySelector busca el elemento con id="productos" (el div vacio)
    const contenedor = document.querySelector("#productos");

    // let: el texto crece en cada vuelta del bucle
    let html = "";

    // Si ningun producto cumple, se muestra un aviso
    if (lista.length === 0) {
        html = "<p>No hay productos que coincidan con la búsqueda.</p>";
    }

    // BUCLE for...of: una vuelta por cada producto
    for (const producto of lista) {
        // TEMPLATE STRING con ${ } para meter los datos.
        // La primera p es la descripcion: es el segundo hijo de la tarjeta (:nth-child(2))
        html += `
            <article class="tarjeta">
                <h3>${producto.nombre}</h3>
                <p><span class="categoria">${nombreCategoria(producto.categoria)}</span>
                   Reemplaza un equipo de ${producto.wattsAntes} W por uno de ${producto.wattsDespues} W,
                   encendido ${producto.horasDia} horas al día.</p>
                <p class="precio">${pesos(producto.precio)}</p>
                <p>Ahorra <span class="ahorro">${ahorroKwhMes(producto).toLocaleString("es-CO", { maximumFractionDigits: 1 })} kWh</span>
                   al mes: <span class="ahorro">${pesos(ahorroPesosMes(producto))}</span></p>
                <button class="btn btn-primary btn-sm" data-id="${producto.id}">Agregar al carrito</button>
            </article>`;
    }

    // innerHTML escribe todo de una vez dentro del contenedor
    contenedor.innerHTML = html;
}

// --- CARRITO ---

// agregarAlCarrito: agrega al carrito el producto que tiene ese id
function agregarAlCarrito(id) {
    for (const producto of productos) {
        // === compara el id numerico con el del producto
        if (producto.id === id) {
            // push: agrega el producto al final del carrito
            carrito.push(producto);
        }
    }
    mostrarCarrito();
}

// mostrarCarrito: dibuja la lista, el total, el ahorro y los meses para pagar
function mostrarCarrito() {
    const lista = document.querySelector("#lista-carrito");

    // ACUMULADORES: empiezan en 0 y van sumando en el bucle
    let itemsHtml = "";
    let total = 0;
    let ahorroMes = 0;

    for (const producto of carrito) {
        itemsHtml += `<li>${producto.nombre}: ${pesos(producto.precio)}</li>`;
        total += producto.precio;          // total = total + precio
        ahorroMes += ahorroPesosMes(producto);
    }

    lista.innerHTML = itemsHtml;
    document.querySelector("#total").textContent = "Total: " + pesos(total);

    // .length = cuantos productos hay. 0 = carrito vacio
    if (carrito.length === 0) {
        document.querySelector("#ahorro").textContent = "El carrito está vacío.";
    } else {
        // Math.ceil redondea hacia arriba: con 18,9 meses todavia no alcanza, se necesitan 19
        const meses = Math.ceil(total / ahorroMes);
        document.querySelector("#ahorro").textContent =
            `Ahorra ${pesos(ahorroMes)} al mes: la compra se paga sola en ${meses} meses.`;
    }
}

// --- EVENTOS: el programa reacciona a lo que hace el usuario ---

// FILTROS con click: cada boton de categoria
const botonesFiltro = document.querySelectorAll(".filtro");
for (const boton of botonesFiltro) {
    // addEventListener("click", funcion): al hacer clic, se ejecuta la funcion
    boton.addEventListener("click", function () {
        // Quita la clase "activo" a todos los botones...
        for (const otro of botonesFiltro) {
            otro.classList.remove("activo");
        }
        // ...y se la pone solo al que se oprimio: el CSS lo pinta de verde
        boton.classList.add("activo");
        // dataset.categoria lee el atributo data-categoria del boton
        categoriaActual = boton.dataset.categoria;
        actualizarCatalogo();
    });
}

// BUSCADOR con input: cada tecla que se escribe actualiza la lista
document.querySelector("#buscador").addEventListener("input", function (evento) {
    // evento.target es el campo de texto; value es lo que se ha escrito
    textoBusqueda = evento.target.value;
    actualizarCatalogo();
});

// CLIC en "Agregar al carrito": se escucha en el contenedor, porque los botones
// los crea JavaScript y se vuelven a crear cada vez que se filtra
document.querySelector("#productos").addEventListener("click", function (evento) {
    // Si el elemento clicado tiene data-id, es un boton "Agregar al carrito"
    if (evento.target.dataset.id) {
        // dataset.id es texto ("1"); Number lo convierte en numero (1)
        agregarAlCarrito(Number(evento.target.dataset.id));
    }
});

// Boton "Vaciar carrito": el carrito vuelve a ser un arreglo vacio
document.querySelector("#vaciar").addEventListener("click", function () {
    carrito = [];
    mostrarCarrito();
});

// --- Al cargar la pagina ---
actualizarCatalogo();
mostrarCarrito();
