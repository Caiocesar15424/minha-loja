// Troque os links de exemplo pelos seus links de afiliado.
const products=[
{name:"Camiseta básica oversized",cat:"roupas",label:"Roupas",price:"R$ 49,90",old:"R$ 69,90",img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85",link:"https://www.shopee.com.br/"},
{name:"Tênis casual urbano",cat:"tenis",label:"Tênis",price:"R$ 129,90",old:"R$ 159,90",img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85",link:"https://www.shopee.com.br/"},
{name:"Moletom minimalista",cat:"roupas",label:"Roupas",price:"R$ 89,90",old:"",img:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=85",link:"https://www.shopee.com.br/"},
{name:"Bolsa transversal",cat:"acessorios",label:"Acessórios",price:"R$ 59,90",old:"R$ 79,90",img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=85",link:"https://www.shopee.com.br/"},
{name:"Tênis esportivo",cat:"tenis",label:"Tênis",price:"R$ 149,90",old:"",img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85",link:"https://www.shopee.com.br/"},
{name:"Boné clássico",cat:"acessorios",label:"Acessórios",price:"R$ 39,90",old:"R$ 49,90",img:"https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=700&q=85",link:"https://www.shopee.com.br/"},
{name:"Calça jeans reta",cat:"roupas",label:"Roupas",price:"R$ 99,90",old:"",img:"https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=85",link:"https://www.shopee.com.br/"},
{name:"Óculos de sol",cat:"acessorios",label:"Acessórios",price:"R$ 34,90",old:"R$ 49,90",img:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85",link:"https://www.shopee.com.br/"}
];
let category="todos";
const grid=document.querySelector("#grid"),search=document.querySelector("#search");
function render(){const term=search.value.toLowerCase().trim();const list=products.filter(p=>(category==="todos"||p.cat===category)&&(p.name.toLowerCase().includes(term)||p.label.toLowerCase().includes(term)));grid.innerHTML=list.map(p=>`<article class="product"><img src="${p.img}" alt="${p.name}" loading="lazy"><p>${p.label}</p><h3>${p.name}</h3><span class="price">${p.price}</span>${p.old?`<span class="old">${p.old}</span>`:""}<br><a class="buy" href="${p.link}" target="_blank" rel="noopener">VER OFERTA →</a></article>`).join("");document.querySelector("#empty").hidden=list.length>0;}
document.querySelectorAll("nav button").forEach(b=>b.addEventListener("click",()=>{document.querySelector("nav .active").classList.remove("active");b.classList.add("active");category=b.dataset.cat;render()}));
search.addEventListener("input",render);document.querySelector("#search-form").addEventListener("submit",e=>e.preventDefault());
document.querySelector("#count").textContent="0";
document.querySelector(".bag").addEventListener("click",()=>{const t=document.querySelector("#toast");t.textContent="As compras são finalizadas no site parceiro.";t.style.display="block";setTimeout(()=>t.style.display="none",2500)});
document.querySelector("#year").textContent=new Date().getFullYear();render();