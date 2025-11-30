const menuOptions = [
  { name: "X-Salada", price: 30, vegan: false, src: "./img/xsalada.jpeg" },
  { name: "X-Bacon", price: 34, vegan: false, src: "./img/xbacon.png" },
  { name: "X-Bacon Egg", price: 39, vegan: false, src: "./img/bacon-egg.png" },
  { name: "Monstruoso", price: 50, vegan: false, src: "./img/monstruoso.png" },
  { name: "Big Vegano", price: 55, vegan: true, src: "./img/xvegan.png" },
  { name: "X-Vegan", price: 45, vegan: true, src: "./img/monstruoso-vegan.png" },
];
/* o forEach vai mostra tudo */
/* o map vai mapear os itens e aplicar um desconto de 10%  */
/* o reduce vai somar o valor total do pedido */
/* o filter vai filtrar os itens que são vegetarianos */


const botaofForeach = document.querySelector(".botao-foreach")
const botaoMap = document.querySelector(".botao-map")
const botaoReduce = document.querySelector(".botao-reduce")
const botaoFilter = document.querySelector(".botao-filter")
const ul = document.querySelector("ul")

function clicar (items) {
ul.innerHTML ="";
items.forEach((item)=>{
    ul.innerHTML +=`
    <li> <img src= "${item.src}" alt=$"{item.name}"
    <p>${item.name}</p> <p class="item-price">
     R$: ${item.price.toFixed(2)}</p>
     </li>`
})
}
botaofForeach.addEventListener("click",()=>{
    clicar(menuOptions)
})
 const desconto = menuOptions.map((item)=>({
    ...item,
price:item.price*0.9
 }))
 botaoMap.addEventListener("click", ()=>{
    clicar(desconto)
 })
 botaoReduce.addEventListener("click",()=>{
const total = menuOptions.reduce((acc,item)=> acc+item.price,0)
 ul.innerHTML = 
 `<h2 style="color:red;text-align:center;">Total R$:${total.toFixed(2)}</h2>`
 })
 const vegetarianos = menuOptions.filter((item)=>{
    return item.vegan
 })
 botaoFilter.addEventListener("click",()=>{
    clicar(vegetarianos)
 })