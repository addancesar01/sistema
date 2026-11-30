
let eventos = [];

// Cadastrar evento
document.getElementById("formEvento").addEventListener("submit", function(event) {
    event.preventDefault();

    let nome = document.getElementById("nomeEvento").value;
    let categoria = document.getElementById("categoriaEvento").value;
    let data = document.getElementById("dataEvento").value;
    let descricao = document.getElementById("descricaoEvento").value;

    let evento = {
        nome: nome,
        categoria: categoria,
        data: data,
        descricao: descricao,
        realizado: false
    };

    eventos.push(evento);

    document.getElementById("formEvento").reset();

    document.getElementById("mensagem").textContent =
        "Evento cadastrado com sucesso!";

    mostrarEventos();
});

// Mostrar eventos
function mostrarEventos() {
    let lista = document.getElementById("listaEventos");

    lista.innerHTML = "";

    let categoriaFiltro = document.getElementById("filtroCategoria").value;
    let situacaoFiltro = document.getElementById("filtroSituacao").value;

    let encontrados = 0;

    for (let i = 0; i < eventos.length; i++) {
        let evento = eventos[i];

        // Filtrar categoria
        if (categoriaFiltro != "Todas" && evento.categoria != categoriaFiltro) {
            continue;
        }

        // Filtrar situação
        if (situacaoFiltro == "Pendente" && evento.realizado == true) {
            continue;
        }

        if (situacaoFiltro == "Realizado" && evento.realizado == false) {
            continue;
        }

        encontrados++;

        // Formatar data
        let partes = evento.data.split("-");
        let dataFormatada = partes[2] + "/" + partes[1] + "/" + partes[0];

        // Criar cartão do evento
        lista.innerHTML += `
            <div class="evento ${evento.realizado ? "realizado" : ""}">

                <div class="evento-topo">
                    <div>
                        <h3>${evento.nome}</h3>
                        <span class="categoria">${evento.categoria}</span>
                    </div>

                    <span class="status">
                        ${evento.realizado ? "Realizado" : "Pendente"}
                    </span>
                </div>

                <p class="evento-data">
                    📅 ${dataFormatada}
                </p>

                <p class="evento-descricao">
                    ${evento.descricao}
                </p>

                <div class="acoes">
                    <button
                        class="botao-acao"
                        onclick="concluir(${i})"
                        ${evento.realizado ? "disabled" : ""}
                    >
                        ${evento.realizado ? "Concluído ✓" : "Concluir"}
                    </button>

                    <button
                        class="botao-acao excluir"
                        onclick="excluir(${i})"
                    >
                        Excluir
                    </button>
                </div>

            </div>
        `;
    }

    // Mostrar aviso se não houver eventos
    document.getElementById("avisoVazio").hidden = encontrados > 0;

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

// Atualizar números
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

    document.getElementById("totalEventos").textContent = total;
    document.getElementById("eventosRealizados").textContent = realizados;
    document.getElementById("eventosPendentes").textContent = pendentes;
}

// Filtros
document.getElementById("filtroCategoria").addEventListener("change", mostrarEventos);

document.getElementById("filtroSituacao").addEventListener("change", mostrarEventos);

// Iniciar página
mostrarEventos();
