const PRODUCTS = [ {
    id:1, name:"Game Server Hosting", category:"hosting", price:25000, icon:"🖥️", desc:"Hosting server game dengan performa stabil. Harga mulai dari."
},  {
    id:2, name:"Web Hosting", category:"hosting", price:15000, icon:"🌐", desc:"Layanan hosting website untuk berbagai kebutuhan."
},  {
    id:3, name:"SA-MP Development", category:"development", price:50000, icon:"🎮", desc:"Jasa pembuatan dan pengembangan gamemode SA-MP."
},  {
    id:4, name:"Website Development", category:"website", price:75000, icon:"💻", desc:"Pembuatan website modern sesuai kebutuhan proyekmu."
},  {
    id:5, name:"APK Premium", category:"digital-goods", price:10000, icon:"📱", desc:"Produk aplikasi digital. Tanyakan ketersediaan kepada admin."
},  {
    id:6, name:"Discord Nitro", category:"digital-goods", price:45000, icon:"💎", desc:"Layanan Discord. Detail paket dikonfirmasi melalui admin."
},  {
    id:7, name:"Game Top Up", category:"topup", price:10000, icon:"🕹️", desc:"Top up game favorit. Harga menyesuaikan pilihan nominal."
}];
// Ganti nomor WhatsApp di bawah (format 62xxxxxxxxxx, tanpa tanda +).
const SETTINGS= {
    wa:"6281234567890", storeName:"FARVIA"
};
const CART_KEY="farvia_cart", CATEGORY=document.body.dataset.category||"all";
const CATEGORY_NAMES= {
    hosting:"Hosting", development:"Development", website:"Website", "digital-goods":"Digital Goods", topup:"Top Up"
};
const money=n=>new Intl.NumberFormat("id-ID",  {
    style:"currency", currency:"IDR", maximumFractionDigits:0
}).format(n||0);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function readCart(){try{return JSON.parse(localStorage.getItem(CART_KEY)||"[]")}catch(e){return []}}let cart=readCart();
function saveCart(){localStorage.setItem(CART_KEY,JSON.stringify(cart))}
function updateCount(){const e=document.getElementById("cartCount");if(e)e.textContent=cart.reduce((a,x)=>a+x.qty,0)}
function renderProducts(){const grid=document.getElementById("productGrid");if(!grid)return;const q=(document.getElementById("searchInput")?.value||"").toLowerCase();const list=PRODUCTS.filter(p=>(CATEGORY==="all"||p.category===CATEGORY)&&(p.name+" "+p.desc).toLowerCase().includes(q));grid.innerHTML=list.length?list.map(p=>`<article class="product"><div class="product-art">${esc(p.icon||"✦")}</div><div class="product-body"><span class="tag">${esc(CATEGORY_NAMES[p.category])}</span><h3>${esc(p.name)}</h3><p class="desc">${esc(p.desc)}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="btn small primary" onclick="addToCart($ {
    p.id
})">+ Keranjang</button></div></div></article>`).join(""):`<div class="empty">Produk belum tersedia atau tidak ditemukan.</div>`}
function addToCart(id){const p=PRODUCTS.find(x=>x.id===id);if(!p)return;const x=cart.find(x=>x.id===id);if(x)x.qty++;else cart.push({id,qty:1});saveCart();updateCount();toast("Produk ditambahkan ke keranjang")}
function openCart(){renderCart();document.getElementById("cartModal").classList.add("show")}
function closeCart(){document.getElementById("cartModal").classList.remove("show")}
function renderCart(){const el=document.getElementById("cartContent");cart=cart.filter(x=>PRODUCTS.some(p=>p.id===x.id));if(!cart.length){el.innerHTML='<div class="empty">Keranjangmu masih kosong.</div>';return}let total=0;const rows=cart.map(x=>{const p=PRODUCTS.find(y=>y.id===x.id),sub=p.price*x.qty;total+=sub;return `<div class="cart-item"><div><b>${esc(p.name)}</b><br><small>${money(p.price)} × ${x.qty}</small></div><div class="qty"><button onclick="changeQty($ {
    x.id
}, -1)">−</button><b>${x.qty}</b><button onclick="changeQty($ {
    x.id
}, 1)">+</button></div></div>`}).join("");el.innerHTML=`<div class="cart-list">${rows}</div><div class="total"><span>Total perkiraan</span><span>${money(total)}</span></div><div class="notice">Harga dan ketersediaan akan dikonfirmasi admin sebelum pembayaran.</div><button class="btn primary" style="width:100%" onclick="checkout()">Lanjut Checkout via WhatsApp ↗</button>`}
function changeQty(id,d){const x=cart.find(y=>y.id===id);if(!x)return;x.qty+=d;if(x.qty<=0)cart=cart.filter(y=>y.id!==id);saveCart();updateCount();renderCart()}
function checkout(){if(!cart.length)return;const lines=cart.map(x=>{const p=PRODUCTS.find(y=>y.id===x.id);return `- ${p.name} x${x.qty} (${money(p.price*x.qty)})`});const total=cart.reduce((s,x)=>s+PRODUCTS.find(p=>p.id===x.id).price*x.qty,0);openWA(`Halo admin ${SETTINGS.storeName}, saya ingin memesan:\n\n${lines.join("\n")}\n\nTotal perkiraan: ${money(total)}\n\nMohon info ketersediaan dan cara pembayarannya.`)}
function contactAdmin(){openWA("Halo admin FARVIA, saya ingin bertanya mengenai produk dan layanan yang tersedia.")}
function openWA(msg){const n=SETTINGS.wa.replace(/\D/g,"");if(!n||n==="6281234567890"){alert("Ganti nomor WhatsApp pada bagian SETTINGS di file js/app.js terlebih dahulu.");return}window.open("https://wa.me/"+n+"?text="+encodeURIComponent(msg),"_blank")}
function toast(msg) {
    let t=document.getElementById("toast");if(!t) {
        t=document.createElement("div");t.id="toast";t.style.cssText="position:fixed;bottom:22px;left:50%;transform:translateX(-50%);background:#26374d;color:white;padding:12px 18px;border:1px solid #496383;border-radius:12px;z-index:90;font-size:14px";document.body.append(t)
    }
    t.textContent=msg;t.style.display="block";clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.style.display="none", 1900)
}
document.addEventListener("DOMContentLoaded", ()=> {
    renderProducts();updateCount();const y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();const s=document.getElementById("searchInput");if(s)s.addEventListener("input", renderProducts);const m=document.getElementById("cartModal");if(m)m.addEventListener("click", e=> {
        if(e.target===m)closeCart()
    })
});
