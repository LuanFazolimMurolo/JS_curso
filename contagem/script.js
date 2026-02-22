function contar(){
    let ini = Number(document.getElementById("inicio").value)
    let fim = Number(document.getElementById("fim").value)
    let passos = Number(document.getElementById("passos").value)

    let res = document.getElementById("res")
    res.innerHTML = ""

    if (ini == "" || fim == ""){
        alert("LEIA COM ATENCAO A SUAS RESPOSTAS!!")

    }

    else{


        if(passos <= 0){
            alert("Passos inválido! Considerando passo = 1")
            passos = 1
        }
        for(let cont = ini; cont <= fim; cont += passos){
            res.innerHTML += `${cont} 👉 `
        }

        res.innerHTML += "🏁"
    }
}