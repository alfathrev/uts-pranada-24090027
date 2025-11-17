// ===== LOGIN =====
const CORRECT_EMAIL = "pranadaalfath@gmail.com";
const CORRECT_PW = "24090027";

const summary = {
  totalProducts: 120,
  totalSales: 85,
  totalRevenue: 12500000
};

let products = [
  { id:1, name:"Kopi Gayo", price:25000, stock:50 },
  { id:2, name:"Teh Hitam", price:18000, stock:30 },
  { id:3, name:"Coklat Aceh", price:30000, stock:20 }
];

function formatRp(n){
  return "Rp " + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,".");
}

const loginForm = document.getElementById("loginForm");
if(loginForm){
  document.getElementById("loginBtn").addEventListener("click", ()=>{
    const email = document.getElementById("email").value.trim();
    const pw = document.getElementById("password").value.trim();
    const err = document.getElementById("loginError");

    err.style.display="none";
    err.textContent="";

    if(!email || !pw){
      err.textContent = "Email dan password tidak boleh kosong.";
      err.style.display="block";
      return;
    }

    if(email !== CORRECT_EMAIL || pw !== CORRECT_PW){
      err.textContent = "Email atau password salah!";
      err.style.display="block";
      return;
    }

    alert("Login berhasil!");
    window.location.href = "dashboard.html";
  });
}


// ===== SIDEBAR ACTIVE FIX =====
function setActive(btn){
  document.querySelectorAll(".side-btn").forEach(el => el.classList.remove("active"));
  btn.classList.add("active");
}

const btnHome = document.getElementById("btnHome") || document.getElementById("btnHome2");
const btnProducts = document.getElementById("btnProducts") || document.getElementById("btnProducts2");

if(btnHome){
  btnHome.addEventListener("click", ()=>{
    setActive(btnHome);
    window.location.href = "dashboard.html";
  });
}

if(btnProducts){
  btnProducts.addEventListener("click", ()=>{
    setActive(btnProducts);
    window.location.href = "products.html";
  });
}


// ===== DASHBOARD =====
if(document.getElementById("totalProducts")){
  document.getElementById("totalProducts").textContent = summary.totalProducts;
  document.getElementById("totalSales").textContent = summary.totalSales;
  document.getElementById("totalRevenue").textContent = formatRp(summary.totalRevenue);

  const vp = document.getElementById("viewProducts");
  if(vp){
    vp.addEventListener("click", ()=> window.location.href = "products.html");
  }
}


// ===== PRODUCTS PAGE =====
function renderProducts(){
  const tbody = document.querySelector("#productsTable tbody");
  if(!tbody) return;

  tbody.innerHTML = "";

  products.forEach((p,i)=>{
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i+1}</td>
      <td>${p.name}</td>
      <td>${p.price}</td>
      <td>${p.stock}</td>
      <td>
        <button class="act edit" data-id="${p.id}">✏️</button>
        <button class="act del" data-id="${p.id}">🗑️</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.querySelectorAll(".del").forEach(btn=>{
    btn.addEventListener("click",()=>{
      const id = Number(btn.dataset.id);
      const prod = products.find(p=>p.id===id);
      if(confirm("Hapus produk "+prod.name+" ?")){
        products = products.filter(p=>p.id!==id);
        renderProducts();
      }
    });
  });

  document.querySelectorAll(".edit").forEach(btn=>{
    btn.addEventListener("click",()=>{
      const id = Number(btn.dataset.id);
      const prod = products.find(p=>p.id===id);
      alert("Edit produk: "+prod.name);
    });
  });
}

if(document.getElementById("productsTable")){
  renderProducts();
}
