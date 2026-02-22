function carregar(){
    var msg = document.getElementById("msg")
    var img = document.getElementById("imagem")
    var data = new Date()
    var hora = data.getHours()
    //hora = 12
    msg.innerHTML = `Agora são ${hora} horas.`
    
    if (hora >= 5 && hora < 12){
        img.src = "imagens/manha.png"
        document.body.style.background = "#f2cb71"
        document.body.style.color = "#f2cb71"



    }else if (hora >= 12 && hora < 18){
        img.src = "imagens/tarde.png"
        document.body.style.background = "#c59d67"
        document.body.style.color = "#c59d67"


    }else{
        img.src = "imagens/noite.png"
        document.body.style.background = "#03031b"
        document.body.style.color = "#03031b"

    }
}