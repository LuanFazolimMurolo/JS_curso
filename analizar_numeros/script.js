
document.getElementById("numero").addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        adicionar()
    }
})

var list_tabela = []
var tabela = document.getElementById("tabela")
var final = document.createElement("h4")


function adicionar(){

    final.innerHTML = ""
    let input = document.getElementById("numero")
    let num = Number(input.value)

    input.value = ""      // 👈 limpa o campo
    input.focus()
   

    if (0 >= num || num > 100 || num == ""){
        alert("VALORES INVALIDOS")
        return
    }
    
    if(!analizar_rep(num)){
        alert(`${num} Já esta na tabela`)
        return
    }

    list_tabela.push(num)
    colocar_tabela()

}   

function analizar_rep(num){
    
    if (list_tabela.indexOf(num) == -1){//se numero nao estiver na tabela
        return true
    }else{
        return false
    }
}


function colocar_tabela(){
    tabela.innerHTML = ""
    for(var cont in list_tabela){
        let item = document.createElement("option")
        item.innerHTML += list_tabela[cont]
        tabela.appendChild(item)
        cont++
    }
}


function finalizar(){
    final.innerHTML = ""
    function total_num(){
        let total = list_tabela.length
        final.innerHTML += `<storm>${total}</storm> Número/s ao todo<br>`
        return total
    
    }

    function maior_menor_val(){
        list_tabela.sort((a, b) => a - b)
        final.innerHTML += `<storm>${list_tabela[list_tabela.length -1 ]}</storm> É o <storm>MAIOR (+)<storm> numero da tabela<br>`
        final.innerHTML += `<storm>${list_tabela[0]}</storm> É o <storm>MENOR (-)</storm> numero da tabela<br>`


    }

    function soma(){
        var soma = 0
        for(let item in list_tabela){
            soma+= list_tabela[item]
        }
        final.innerHTML += `<storm>${soma}</storm> É a soma de todos<br>`
        return soma


    }


    function media(soma,total){
        final.innerHTML += `<storm>${soma/total}</storm> É a media`


    }

    total =total_num()
    maior_menor_val()
    soma_tu = soma()

    media(soma_tu,total)
    final.innerHTML += `<br><br>${list_tabela}`

    document.querySelector("section").appendChild(final)
    

}