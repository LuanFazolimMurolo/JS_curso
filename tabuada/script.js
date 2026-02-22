function gerar(){
    let num = document.getElementById("numero").value
    let tabu = document.getElementById("tabuada")
    let quant = document.getElementById("quant").value
    num = Number(num)
    quant - Number(quant)
    tabu.innerHTML = ""

    if (num == ""){
        alert("ERRO DIGITE UM VALOR")
    }else{
        if(quant == ""){
            quant = 10
        }
        for(var cont = 0; cont<=quant; cont++){
            let item = document.createElement("option")
            item.text = `${num} x ${cont} = ${num*cont}`
            tabu.appendChild(item)  
        }
    }

}