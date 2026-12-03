// U4 - Selectores del DOM. Los四个 métodos se demuestran en el laboratorio.

const products = [
    { id: 1, name: 'Laptop Creator Pro', cat: 'Computación', price: 5890, desc: 'Potencia para estudiar, diseñar y programar.', tag: 'TOP VENTAS', img: 'photo-1496181133206-80ce9b88a853' },
    { id: 2, name: 'Headphones Studio', cat: 'Audio', price: 690, desc: 'Audio inmersivo para cada momento.', tag: 'NUEVO', img: 'photo-1505740420928-5e560c06d30e' },
    { id: 3, name: 'Smartphone Ultra', cat: 'Móviles', price: 3490, desc: 'Captura, crea y mantente conectado.', tag: 'DESTACADO', img: 'photo-1511707171634-5f897ff02aa9' },
    { id: 4, name: 'Teclado Mechanical X', cat: 'Accesorios', price: 480, desc: 'Respuesta precisa y diseño compacto.', tag: 'POPULAR', img: 'photo-1541140532154-b024d705b90a' },
    { id: 5, name: 'Monitor Vision 27', cat: 'Computación', price: 2190, desc: 'Más espacio para tus mejores ideas.', tag: 'PRO', img: 'photo-1527443224154-c4a3942d3acf' },
    { id: 6, name: 'Cámara Mirrorless', cat: 'Accesorios', price: 4290, desc: 'Imágenes profesionales en tus manos.', tag: 'CREADORES', img: 'photo-1516035069371-29a1b244cc32' },
    { id: 7, name: 'Smartwatch Active', cat: 'Móviles', price: 890, desc: 'Tu ritmo y tus notificaciones contigo.', tag: 'NUEVO', img: 'photo-1523275335684-37898b6baf30' },
    { id: 8, name: 'Speaker Bluetooth', cat: 'Audio', price: 550, desc: 'Tu música con gran personalidad.', tag: 'OFERTA', img: 'photo-1608043152269-423dbba4e7e1' }
];

const $ = id => document.getElementById(id); 
let category = 'Todos';
let cart = []; 
const format = n => 'Bs ' + n.toLocaleString('es-BO');

function renderProducts() {
    let list = products.filter(p => 
        (category === 'Todos' || p.cat === category) && 
        p.name.toLowerCase().includes($('searchInput').value.toLowerCase())
    ); 

    if ($('sortSelect').value === 'asc') list.sort((a, b) => a.price - b.price); 
    if ($('sortSelect').value === 'desc') list.sort((a, b) => b.price - a.price); 

    $('productGrid').innerHTML = list.map(p => `
        <article class="tarjeta">
            <div class="product-image">
                <img src="https://images.unsplash.com/${p.img}?auto=format&fit=crop&w=650&q=80" alt="${p.name}" loading="lazy">
                <span class="tag">${p.tag}</span>
            </div>
            <div class="product-info">
                <small>${p.cat}</small>
                <h3>${p.name}</h3>
                <p>${p.desc}</p>
                <div class="price-row">
                    <strong>${format(p.price)}</strong>
                    <button class="add-btn" data-add="${p.id}">Agregar +</button>
                </div>
            </div>
        </article>
    `).join(''); 

    $('emptyState').hidden = list.length !== 0; 
}

$('searchInput').addEventListener('input', renderProducts); 
$('sortSelect').addEventListener('change', renderProducts); 

$('filters').addEventListener('click', e => {
    const b = e.target.closest('[data-category]');
    if (!b) return;
    category = b.dataset.category;
    document.querySelectorAll('.chip').forEach(x => x.classList.toggle('active', x === b));
    renderProducts();
});

$('productGrid').addEventListener('click', e => {
    const b = e.target.closest('[data-add]');
    if (!b) return;
    const id = Number(b.dataset.add),
          item = cart.find(x => x.id === id);
          
    if (item) item.qty++;
    else cart.push({ id, qty: 1 });
    
    renderCart();
    toast('Producto agregado al carrito ✓');
});

function renderCart() {
    const count = cart.reduce((s, x) => s + x.qty, 0);
    $('cartCount').textContent = count;
    $('cartCountSide').textContent = '(' + count + ')';
    $('cartTotal').textContent = format(cart.reduce((s, x) => s + products.find(p => p.id === x.id).price * x.qty, 0));
    
    $('cartItems').innerHTML = cart.length ? cart.map(x => {
        const p = products.find(y => y.id === x.id);
        return `
            <div class="cart-item">
                <img src="https://images.unsplash.com/${p.img}?auto=format&fit=crop&w=160&q=65" alt="${p.name}">
                <div>
                    <h4>${p.name}</h4>
                    <small>${format(p.price)}</small>
                </div>
                <div class="qty">
                    <button data-id="${x.id}" data-delta="-1" aria-label="Quitar uno">−</button>
                    ${x.qty}
                    <button data-id="${x.id}" data-delta="1" aria-label="Agregar uno">+</button>
                </div>
            </div>
        `;
    }).join('') : '<p>Tu carrito está vacío. ¡Explora el catálogo!</p>';
}

$('cartItems').addEventListener('click', e => {
    const b = e.target.closest('[data-delta]');
    if (!b) return;
    const item = cart.find(x => x.id === Number(b.dataset.id));
    item.qty += Number(b.dataset.delta);
    cart = cart.filter(x => x.qty > 0);
    renderCart();
});

function toggleCart(open) {
    $('cart').classList.toggle('open', open);
    $('overlay').hidden = !open;
}

$('cartTrigger').onclick = () => toggleCart(true);
$('closeCart').onclick = () => toggleCart(false);
$('overlay').onclick = () => toggleCart(false);
$('checkout').onclick = () => toast('Esta tienda es una demostración académica.');

let timer;
function toast(message) {
    $('toast').textContent = message;
    $('toast').classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => $('toast').classList.remove('show'), 2500);
}

// 1. getElementById: devuelve el elemento con el ID especificado.
let titleChanged = false;
$('changeTitle').addEventListener('click', () => {
    const titulo = document.getElementById('tituloPrincipal');
    titleChanged = !titleChanged;
    titulo.innerHTML = titleChanged ? '¡Explora el poder de <em>JavaScript!</em>' : 'El futuro está <em>en tus manos.</em>';
    toast('Selector getElementById() ejecutado');
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 2. getElementsByClassName: devuelve una colección HTMLCollection viva.
let highlighted = false;
$('highlightCards').addEventListener('click', () => {
    const tarjetas = document.getElementsByClassName('tarjeta');
    highlighted = !highlighted;
    for (let i = 0; i < tarjetas.length; i++) {
        tarjetas[i].classList.toggle('destacada', highlighted);
    }
    toast('Se modificaron ' + tarjetas.length + ' tarjetas');
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
});

// 3. getElementsByTagName: obtiene todos los elementos con etiqueta <p>.
let paragraphChanged = false;
$('changeParagraphs').addEventListener('click', () => {
    const parrafos = document.getElementsByTagName('p');
    paragraphChanged = !paragraphChanged;
    for (let i = 0; i < parrafos.length; i++) {
        parrafos[i].style.color = paragraphChanged ? '#ffcb80' : '';
    }
    toast('Se modificaron ' + parrafos.length + ' párrafos');
});

// 4. getElementsByName: devuelve los controles con atributo name="preferencia".
$('showPreference').addEventListener('click', () => {
    const opciones = document.getElementsByName('preferencia');
    let seleccion = '';
    for (let i = 0; i < opciones.length; i++) {
        if (opciones[i].checked) seleccion = opciones[i].value;
    }
    $('resultado').textContent = seleccion ? 'Elegiste: ' + seleccion : 'Selecciona primero una categoría.';
});

renderProducts();
renderCart();