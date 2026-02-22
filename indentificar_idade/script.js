function verificar(){

    var data = new Date()
    var ano = data.getFullYear()
    var fano = document.getElementById("txtano").value
    var res = document.querySelector("div#res")

    if (fano.length == 0 || fano> ano){
        window.alert("[ERRO] Verifique os dados e tente novamente!!")

    }else{
        var fsex = document.getElementsByName("radsex")
        var idade = ano - Number(fano)
        var genero = ""
        var img = document.createElement("img")
        img.setAttribute("id","foto")
        


    if (fsex[0].checked){
        genero = "Homem"

        if (idade >= 0 && idade < 12){
            img.setAttribute("src","imagens/bb_ho.png")
        } else if (idade < 21){
            img.setAttribute("src","imagens/jov_ho.png")
        } else if (idade < 60){
            img.setAttribute("src","imagens/adu_ho.png")
        } else {
            img.setAttribute("src","imagens/ido_ho.png")
        }

    } else if (fsex[1].checked){
        genero = "Mulher"

        if (idade >= 0 && idade < 12){
            img.setAttribute("src","imagens/bb_mu.png")
        } else if (idade < 21){
            img.setAttribute("src","imagens/jov_mu.png")
        } else if (idade < 60){
            img.setAttribute("src","imagens/adu_mu.png")
        } else {
            img.setAttribute("src","imagens/ido_mu.png")
        }
    }

        

        res.style.textAlign = "center"

        res.innerHTML= `<p>${genero} com ${idade}/${idade - 1} anos<p>`

        res.appendChild(img)
    }
}