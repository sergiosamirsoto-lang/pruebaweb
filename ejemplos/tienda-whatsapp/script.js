const cart = [];
const phone = "50400000000"; // Reemplazar con el número real

document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const productDiv = e.target.closest('.product');
        const name = productDiv.getAttribute('data-name');
        const price = parseInt(productDiv.getAttribute('data-price'));
        
        cart.push({name, price});
        updateCartUI();
        
        // Animación visual
        btn.textContent = "¡Añadido!";
        btn.style.background = "#25d366";
        setTimeout(() => {
            btn.textContent = "Añadir al Carrito";
            btn.style.background = "#1e293b";
        }, 1000);
    });
});

const modal = document.getElementById('cartModal');

document.getElementById('cartBtn').addEventListener('click', () => {
    if(cart.length > 0) modal.classList.add('active');
    else alert("El carrito está vacío");
});

document.getElementById('closeModal').addEventListener('click', () => {
    modal.classList.remove('active');
});

function updateCartUI() {
    document.getElementById('cartCount').textContent = cart.length;
    const list = document.getElementById('cartItems');
    list.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        list.innerHTML += `<li><span>${item.name}</span> <span>L. ${item.price}</span></li>`;
        total += item.price;
    });
    document.getElementById('cartTotal').textContent = total;
}

document.getElementById('checkoutBtn').addEventListener('click', () => {
    let text = "Hola, me gustaría ordenar lo siguiente:%0A";
    let total = 0;
    cart.forEach(item => {
        text += `- ${item.name} (L. ${item.price})%0A`;
        total += item.price;
    });
    text += `%0ATotal a pagar: L. ${total}`;
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
});
