
let eventos = [];

// Cadastrar evento
document.getElementById("formEvento").addEventListener("submit", function(event) {

    event.preventDefault();

    let nome = document.getElementById("nomeEvento").value;
    let categoria = document.getElementById("categoriaEvento").value;
    let data = document.getElementById("dataEvento").value;
    let descricao = document.getElementById("descricaoEvento").value;

    if (nome == "" || categoria == "" || data == "" || descricao == "") {
        alert("Preencha todos os campos!");
    } else {

        let evento = {
            nome: nome,
            categoria: categoria,
            data: data,
            descricao: descricao,
            realizado: false
        };

        eventos.push(evento);

        document.getElementById("formEvento").reset();

        mostrarEventos();
    }
});

// Mostrar eventos
function mostrarEventos() {

    let lista = document.getElementById("listaEventos");

    lista.innerHTML = "";

    for (let i = 0; i < eventos.length; i++) {

        lista.innerHTML += `
            <div class="evento">
                <h3>${eventos[i].nome}</h3>
                <p>Categoria: ${eventos[i].categoria}</p>
                <p>Data: ${eventos[i].data}</p>
                <p>${eventos[i].descricao}</p>

                <p>Status:
                ${eventos[i].realizado ? "Realizado" : "Pendente"}
                </p>

                <button onclick="concluir(${i})">Concluir</button>
                <button onclick="excluir(${i})">Excluir</button>
            </div>
        `;
    }

    atualizarNumeros();
}

// Concluir evento
function concluir(i) {

    eventos[i].realizado = true;

    mostrarEventos();
}

// Excluir evento
function excluir(i) {

    eventos.splice(i, 1);

    mostrarEventos();
}

// Atualizar os números
function atualizarNumeros() {

    let total = eventos.length;
    let realizados = 0;
    let pendentes = 0;

    for (let i = 0; i < eventos.length; i++) {

        if (eventos[i].realizado == true) {
            realizados++;
        } else {
            pendentes++;
        }
    }

    document.getElementById("totalEventos").innerHTML = total;

    document.getElementById("eventosRealizados").innerHTML = realizados;

    document.getElementById("eventosPendentes").innerHTML = pendentes;
}

// Iniciar a página
mostrarEventos();
