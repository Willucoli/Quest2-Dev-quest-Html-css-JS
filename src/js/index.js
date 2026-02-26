const verificaCampoObrigadorio = document.querySelectorAll(".input")

const btnEnviar = document.querySelector(".btnEnviar")

const desativado = document.querySelectorAll(".desativado")


btnEnviar.addEventListener("click", function () {

    verificaCampoObrigadorio.forEach((campo, index) => {

        if (campo.value === "") {
            campo.classList.add("obrigadorios")
            campo.classList.remove("preenchido")
            desativado[index].classList.add("ativo")
        } else{
            campo.classList.add("preenchido")
            campo.classList.remove("obrigadorios")
            desativado[index].classList.remove("ativo")
        }
    }
    )

})



