function getArray() {
    const texto = document.getElementById("numeros").value.trim();

    if (texto === "") return [];

    return texto.split(",").map(n => Number(n.trim()));
}

function mostrarResultados(original, ordenado) {
    document.getElementById("original").textContent = original.join(", ");
    document.getElementById("ordenado").textContent = ordenado.join(", ");
}

function bubbleSort(items) {
    for (let j = 0; j < items.length - 1; j++) {
        for (let i = 0; i < items.length - 1 - j; i++) {
            if (items[i] > items[i + 1]) {
                [items[i], items[i + 1]] = [items[i + 1], items[i]];
            }
        }
    }
    return items;
}

function mergeSort(vetor, inicio, fim) {
    if (inicio < fim) {
        let meio = Math.floor((inicio + fim) / 2);
        mergeSort(vetor, inicio, meio);
        mergeSort(vetor, meio + 1, fim);
        intercalar(vetor, inicio, meio, fim);
    }
    return vetor;
}

function selectionSort(vetor) {
    let menor;

    for (let i = 0; i < vetor.length - 1; i++) {
        menor = i;
        for (let j = i + 1; j < vetor.length; j++) {
            if (vetor[j] < vetor[menor]) {
                menor = j;
            }
        }
        if (i !== menor) {
            [vetor[i], vetor[menor]] = [vetor[menor], vetor[i]];
        }
    }
    return vetor;
}

function insertionSort(vetor) {
    let atual;
    for (let i = 1; i < vetor.length; i++) {
        let j = i - 1;
        atual = vetor[i];
        while (j >= 0 && atual < vetor[j]) {
            vetor[j + 1] = vetor[j];
            j--;
        }
        vetor[j + 1] = atual;
    }
    return vetor; 
}

function intercalar(vetor, inicio, meio, fim) {
    let tamanho = fim - inicio + 1;
    let esquerdo = inicio;
    let direito = meio + 1;
    let fimEsquerdo = false, fimDireito = false;
    let ordenado = [];

    for (let i = 0; i < tamanho; i++) {
        if (!fimEsquerdo && !fimDireito) {
            if (vetor[esquerdo] < vetor[direito]) {
                ordenado[i] = vetor[esquerdo++];
            } else {
                ordenado[i] = vetor[direito++];
            }

            if (esquerdo > meio) fimEsquerdo = true;
            if (direito > fim) fimDireito = true;

        } else {
            if (!fimEsquerdo) {
                ordenado[i] = vetor[esquerdo++];
            } else {
                ordenado[i] = vetor[direito++];
            }
        }
    }

    for (let i = 0; i < tamanho; i++) {
        vetor[inicio + i] = ordenado[i];
    }
}

function usarBubble() {
    const arr = getArray();
    const original = [...arr];
    const ordenado = bubbleSort([...arr]); 
    mostrarResultados(original, ordenado);
}

function usarSelection() {
    const arr = getArray();
    const original = [...arr];
    const ordenado = selectionSort([...arr]);
    mostrarResultados(original, ordenado);
}

function usarInsertion() {
    const arr = getArray();
    const original = [...arr];
    const ordenado = insertionSort([...arr]);
    mostrarResultados(original, ordenado);
}

function usarMerge() {
    const arr = getArray();
    const original = [...arr];
    const ordenado = [...arr];
    mergeSort(ordenado, 0, ordenado.length - 1);
    mostrarResultados(original, ordenado);
}
