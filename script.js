let contador=1
document.querySelector("#bola1").checked=true

setInterval(function(){
    proxima();
},5000)

function proxima(){
    contador=contador+1
    if(contador>2){
        contador=1
    }
    document.querySelector("#bola"+contador).checked=true
}

let cafes=document.querySelector("#cafes")
let valor=0

cafes.addEventListener("change",comer)

function comer(){
    let escolha=cafes.value 
    if(escolha=="biscoito"){
        valor=0
        valor=valor+5
    }
    if(escolha=="bolo"){
       valor=0
       valor=valor+25
    }
    if(escolha=="broa"){
       valor=0
       valor=valor+3
       
    }
    if(escolha=="coxinha"){
       valor=0
       valor=valor+7
      
    }
    if(escolha=="Pão de queijo"){
       valor=0
       valor=valor+3
       
    }
    if(escolha=="rosquinha"){
       valor=0
       valor=valor+12
       
    }
    document.querySelector("#resposta").innerHTML=`o valor do seu pedido é ${valor}`

}
