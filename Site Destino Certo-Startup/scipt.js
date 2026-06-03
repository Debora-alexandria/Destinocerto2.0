// ============================================
// 📦 DADOS DE PRODUTOS
// ============================================
const products = [
    {
        id: 1,
        name: "Vaso Decorativo com Garrafa PET",
        price: 45.00,
        category: "decoracao",
        material: "plastico",
        image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=400&q=80",
        artisan: "Maria Silva"
    },
    {
        id: 2,
        name: "Porta-Lápis com Lata de Alumínio",
        price: 25.00,
        category: "utilidades",
        material: "metal",
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=400&q=80",
        artisan: "João Santos"
    },
    {
        id: 3,
        name: "Bolsa Ecológica com Tecido Reutilizado",
        price: 65.00,
        category: "acessorios",
        material: "texto",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80",
        artisan: "Ana Paula"
    },
    {
        id: 4,
        name: "Luminária com Pote de Vidro",
        price: 89.00,
        category: "decoracao",
        material: "vidro",
        image: "https://images.unsplash.com/photo-1513506003013-d5347e0f95d1?auto=format&fit=crop&w=400&q=80",
        artisan: "Carlos Oliveira"
    },
    {
        id: 5,
        name: "Brinquedo Educativo com Papelão",
        price: 35.00,
        category: "brinquedos",
        material: "papel",
        image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=400&q=80",
        artisan: "Fernanda Lima"
    },
    {
        id: 6,
        name: "Porta-Joias com Caixa de Leite",
        price: 40.00,
        category: "utilidades",
        material: "papel",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=400&q=80",
        artisan: "Patricia Costa"
    },
    {
        id: 7,
        name: "Colar com Tampinhas de Garrafa",
        price: 30.00,
        category: "acessorios",
        material: "plastico",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=400&q=80",
        artisan: "Juliana Martins"
    },
    {
        id: 8,
        name: "Jogo Americano com Retalhos",
        price: 55.00,
        category: "utilidades",
        material: "texto",
        image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=400&q=80",
        artisan: "Roberto Alves"
    }
];

// ============================================
// 🛒 CARRINHO DE COMPRAS
// ============================================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// ============================================
// 🚀 INICIALIZAÇÃO
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    
    const productGrid = document.getElementById('product-grid');
    if (productGrid) {
        renderProducts(products);
    }
    
    const productForm = document.getElementById('product-form');
    if (productForm) {
        productForm.addEventListener('submit', handleProductSubmit);
    }
    
    const priceRange = document.getElementById('price-range');
    if (priceRange) {
        priceRange.addEventListener('input', (e) => {
            document.getElementById('price-value').textContent = e.target.value;
        });
    }
});

// ============================================
// 🎨 FUNÇÕES DE PRODUTOS
// ============================================

function renderProducts(productsToRender) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    
    grid.innerHTML = productsToRender.map(product => `
        <div class="product-card" data-category="${product.category}" data-material="${product.material}" data-price="${product.price}">
            <span class="product-badge">Reciclado</span>
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <p class="product-category">${getCategoryName(product.category)}</p>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-material">
                    <i class="fas fa-recycle"></i>
                    ${getMaterialName(product.material)}
                </p>
                <p class="product-price">R$ ${product.price.toFixed(2).replace('.', ',')}</p>
                <button class="btn-add-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-bag"></i> Adicionar ao Carrinho
                </button>
            </div>
        </div>
    `).join('');
}

function getCategoryName(category) {
    const categories = {
        'decoracao': 'Decoração',
        'utilidades': 'Utilidades',
        'acessorios': 'Acessórios',
        'brinquedos': 'Brinquedos'
    };
    return categories[category] || category;
}

function getMaterialName(material) {
    const materials = {
        'plastico': 'Plástico Reciclado',
        'papel': 'Papel/Papelão',
        'vidro': 'Vidro',
        'metal': 'Metal',
        'texto': 'Tecido',
        'misto': 'Material Misto'
    };
    return materials[material] || material;
}

function filterProducts(filter) {
    const buttons = document.querySelectorAll('.filter-list a');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    if (filter === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === filter);
        renderProducts(filtered);
    }
}

// ============================================
// 🛍️ FUNÇÕES DO CARRINHO
// ============================================

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartCount();
    showNotification(`${product.name} adicionado ao carrinho!`);
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const countElement = document.getElementById('cart-count');
    if (countElement) {
        countElement.textContent = count;
    }
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    if (modal.style.display === 'flex') {
        modal.style.display = 'none';
    } else {
        modal.style.display = 'flex';
        renderCartItems();
    }
}

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const totalValueElement = document.getElementById('cart-total-value');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #6c757d;">
                <i class="fas fa-shopping-bag" style="font-size: 3rem; margin-bottom: 20px; color: #74c69d;"></i>
                <p>Seu carrinho está vazio</p>
                <p style="font-size: 0.9rem; margin-top: 10px;">Adicione produtos sustentáveis!</p>
            </div>
        `;
        totalValueElement.textContent = '0.00';
        return;
    }
    
    let total = 0;
    cartItemsContainer.innerHTML = cart.map(item => {
        total += item.price * item.quantity;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>R$ ${item.price.toFixed(2).replace('.', ',')}</p>
                    <div class="cart-item-quantity">
                        <button onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <i class="fas fa-trash cart-item-remove" onclick="removeFromCart(${item.id})"></i>
            </div>
        `;
    }).join('');
    
    totalValueElement.textContent = total.toFixed(2).replace('.', ',');
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            renderCartItems();
            updateCartCount();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCartItems();
}

async function checkout() {
    if (cart.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const orderData = {
        items: cart,
        total: total,
        date: new Date().toISOString(),
        status: 'pending'
    };
    
    console.log("Dados do pedido para o banco de dados:", orderData);
    
    alert(`Compra finalizada com sucesso!\nTotal: R$ ${total.toFixed(2).replace('.', ',')}\n\nEm breve integraremos com o sistema de pagamento!`);
    
    cart = [];
    saveCart();
    updateCartCount();
    toggleCart();
}

// ============================================
// 📝 FORMULÁRIO DE PRODUTO
// ============================================

async function handleProductSubmit(event) {
    event.preventDefault();
    
    const formData = {
        productName: document.getElementById('productName').value,
        productPrice: parseFloat(document.getElementById('productPrice').value),
        productCategory: document.getElementById('productCategory').value,
        productMaterial: document.getElementById('productMaterial').value,
        productDescription: document.getElementById('productDescription').value,
        stockQuantity: parseInt(document.getElementById('stockQuantity').value),
        productionTime: parseInt(document.getElementById('productionTime').value),
        sellerName: document.getElementById('sellerName').value,
        sellerEmail: document.getElementById('sellerEmail').value,
        sellerPhone: document.getElementById('sellerPhone').value,
        sellerCity: document.getElementById('sellerCity').value,
        status: 'pending_review',
        submittedAt: new Date().toISOString()
    };
    
    console.log("Produto enviado para avaliação:", formData);
    
    document.getElementById('product-form').style.display = 'none';
    document.getElementById('form-message').style.display = 'block';
    
    const fileInput = document.getElementById('productImages');
    if (fileInput.files.length > 0) {
        console.log(`${fileInput.files.length} imagens prontas para upload`);
    }
}
// ============================================
// 🔔 NOTIFICAÇÕES
// ============================================

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed; top: 100px; right: 20px; background: #40916c; color: white;
        padding: 20px 30px; border-radius: 10px; box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 1000; font-weight: 600;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}