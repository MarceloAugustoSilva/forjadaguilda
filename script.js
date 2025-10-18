/* * 3. Função JS e Teste com console.assert()
 * Esta função calcula o valor de venda de um item (em moedas de ouro)
 * com base no seu poder e raridade.
 */
function calcularValorVenda(poder, raridade) {
    // Garante que o poder é um número
    const poderNumerico = Number(poder);
    if (isNaN(poderNumerico) || poderNumerico < 0) {
        return 0;
    }

    switch (raridade) {
        case 'Comum':
            return poderNumerico * 2;
        case 'Rara':
            return poderNumerico * 5;
        case 'Épica':
            return poderNumerico * 10;
        case 'Lendária':
            return poderNumerico * 25;
        default:
            return 0;
    }
}

// --- Testes com console.assert() ---
// Para ver o resultado, abra o Console do Desenvolvedor no navegador (F12).
// Se o teste passar, nada aparece. Se falhar, um erro será logado.
console.log("Executando testes da função calcularValorVenda()...");

// Teste 1: Item Comum
console.assert(calcularValorVenda(10, 'Comum') === 20, "Falha: Item Comum de poder 10 deveria valer 20.");
// Teste 2: Item Raro
console.assert(calcularValorVenda(10, 'Rara') === 50, "Falha: Item Raro de poder 10 deveria valer 50.");
// Teste 3: Item Épico
console.assert(calcularValorVenda(10, 'Épica') === 100, "Falha: Item Épico de poder 10 deveria valer 100.");
// Teste 4: Item Lendário
console.assert(calcularValorVenda(10, 'Lendária') === 250, "Falha: Item Lendário de poder 10 deveria valer 250.");
// Teste 5: Teste com valor 0
console.assert(calcularValorVenda(0, 'Comum') === 0, "Falha: Item de poder 0 deveria valer 0.");
// Teste 6: Teste com entrada inválida
console.assert(calcularValorVenda('abc', 'Rara') === 0, "Falha: Poder inválido deveria valer 0.");

console.log("Testes concluídos.");


/*
 * 1. Validação de Formulário, Desafio e Funcionalidades da Guilda
 */
document.addEventListener('DOMContentLoaded', () => {
    
    // Nosso "banco de dados" da guilda para checar itens duplicados.
    // Usamos um Set para garantir que cada nome seja único.
    const registroDaGuilda = new Set();

    // Seleciona os elementos do formulário
    const itemForm = document.getElementById('itemForm');
    const itemName = document.getElementById('itemName');
    const itemPower = document.getElementById('itemPower');
    const itemRarity = document.getElementById('itemRarity');
    
    // Seleciona os spans de mensagem
    const nameError = document.getElementById('nameError');
    const powerError = document.getElementById('powerError');
    const successMessage = document.getElementById('successMessage');
    
    // Seleciona o container principal para o efeito de brilho
    const container = document.querySelector('.container');

    // Adiciona o "ouvinte" de evento para o envio (submit) do formulário
    itemForm.addEventListener('submit', (event) => {
        // Previne o envio padrão do formulário (que recarregaria a página)
        event.preventDefault(); 
        
        let isValid = true; // Flag de controle

        // --- Limpa erros e sucessos antigos ---
        nameError.textContent = '';
        powerError.textContent = '';
        successMessage.textContent = ''; // Limpa a msg de sucesso

        // --- Pega os valores e normaliza o nome ---
        const nomeDoItem = itemName.value.trim();
        // Usamos toLowerCase() para que "Espada" e "espada" sejam o mesmo item
        const nomeNormalizado = nomeDoItem.toLowerCase();
        const powerValue = itemPower.value.trim();


        // --- Validação 1: Nome da Arma (Vazio ou Duplicado) ---
        if (nomeDoItem === '') {
            nameError.textContent = 'O nome da arma é obrigatório.';
            isValid = false;
        } 
        // Checagem de duplicata
        else if (registroDaGuilda.has(nomeNormalizado)) {
            nameError.textContent = 'Este item já foi registrado na guilda!';
            isValid = false;
        }

        // --- Validação 2 (Desafio): Poder de Ataque ---
        if (powerValue === '') {
            // Erro 1: Vazio
            powerError.textContent = 'O poder de ataque é obrigatório.';
            isValid = false;
        } else if (isNaN(powerValue) || Number(powerValue) <= 0) {
            // Erro 2: Formato Incorreto (não é número ou é zero/negativo)
            powerError.textContent = 'O poder de ataque deve ser um número positivo.';
            isValid = false;
        }

        // --- Se tudo for válido ---
        if (isValid) {
            // Adiciona o item ao registro da guilda
            registroDaGuilda.add(nomeNormalizado);

            // Pega a raridade para o brilho
            const raridade = itemRarity.value;
            let glowClass = '';
            
            // Define qual classe de brilho usar
            switch (raridade) {
                case 'Rara': glowClass = 'glow-rara'; break;
                case 'Épica': glowClass = 'glow-epica'; break;
                case 'Lendária': glowClass = 'glow-lendaria'; break;
                case 'Comum': glowClass = 'glow-comum'; break;
            }

            // Aplica o brilho e a mensagem de sucesso
            if (glowClass) {
                container.classList.add(glowClass);
            }
            successMessage.textContent = 'Item registrado com sucesso!';
            
            // Loga os detalhes no console para o desenvolvedor
            const valor = calcularValorVenda(powerValue, raridade);
            console.log('--- Item Registrado ---');
            console.log(`Nome: ${nomeDoItem}`);
            console.log(`Raridade: ${raridade}`);
            console.log(`Poder: ${powerValue}`);
            console.log(`Valor de Venda (Ouro): ${valor}`);

            // Limpa o formulário
            itemForm.reset();

            // Timer para remover o brilho e a mensagem de sucesso
            // A animação dura 1.5s, removemos após 2s.
            setTimeout(() => {
                if (glowClass) {
                    container.classList.remove(glowClass);
                }
                successMessage.textContent = ''; // Limpa a mensagem de sucesso
            }, 2000); // 2000 milissegundos = 2 segundos

        } else {
            console.warn('Validação falhou. O item não foi registrado.');
        }
        /* ... (Função calcularValorVenda e testes console.assert) ... */
/* ... (permanecem iguais) ... */


/*
 * FUNÇÃO PARA CRIAR E ANIMAR AS FAÍSCAS
 */
function emitirFaiscas(corClasse, quantidade = 15) {
    const minLeft = 10; // Mínimo de 10% da largura da tela
    const maxLeft = 90; // Máximo de 90% da largura da tela

    for (let i = 0; i < quantidade; i++) {
        const spark = document.createElement('span');
        spark.classList.add('spark', corClasse);
        
        // Posição horizontal aleatória na parte inferior da tela
        const randomLeft = Math.random() * (maxLeft - minLeft) + minLeft; // % da tela
        spark.style.left = `${randomLeft}%`;

        // Duração e atraso aleatórios para o efeito ser mais natural
        const duration = Math.random() * (2.5 - 1.5) + 1.5; // Entre 1.5s e 2.5s
        const delay = Math.random() * 0.5; // Até 0.5s de atraso
        
        spark.style.animation = `spark-rise ${duration}s ease-out ${delay}s forwards`; // 'forwards' mantém o estado final (sumir)

        document.body.appendChild(spark);

        // Remove a faísca do DOM depois que a animação termina
        spark.addEventListener('animationend', () => {
            spark.remove();
        });
    }
}


/*
 * 1. Validação de Formulário, Desafio e Funcionalidades da Guilda
 */
document.addEventListener('DOMContentLoaded', () => {
    
    const registroDaGuilda = new Set();

    const itemForm = document.getElementById('itemForm');
    const itemName = document.getElementById('itemName');
    const itemPower = document.getElementById('itemPower');
    const itemRarity = document.getElementById('itemRarity');
    
    const nameError = document.getElementById('nameError');
    const powerError = document.getElementById('powerError');
    const successMessage = document.getElementById('successMessage');
    
    const container = document.querySelector('.container');

    itemForm.addEventListener('submit', (event) => {
        event.preventDefault(); 
        
        let isValid = true; 

        nameError.textContent = '';
        powerError.textContent = '';
        successMessage.textContent = ''; 

        const nomeDoItem = itemName.value.trim();
        const nomeNormalizado = nomeDoItem.toLowerCase();
        const powerValue = itemPower.value.trim();


        if (nomeDoItem === '') {
            nameError.textContent = 'O nome da arma é obrigatório.';
            isValid = false;
        } else if (registroDaGuilda.has(nomeNormalizado)) {
            nameError.textContent = 'Este item já foi registrado na guilda!';
            isValid = false;
        }

        if (powerValue === '') {
            powerError.textContent = 'O poder de ataque é obrigatório.';
            isValid = false;
        } else if (isNaN(powerValue) || Number(powerValue) <= 0) {
            powerError.textContent = 'O poder de ataque deve ser um número positivo.';
            isValid = false;
        }
        
        if (isValid) {
            registroDaGuilda.add(nomeNormalizado);

            const raridade = itemRarity.value;
            let glowClass = '';
            let sparkColorClass = ''; // NOVO: Classe para a cor da faísca
            
            // Define qual classe de brilho e de cor da faísca usar
            switch (raridade) {
                case 'Comum': 
                    glowClass = 'glow-comum'; 
                    sparkColorClass = 'comum';
                    break;
                case 'Rara': 
                    glowClass = 'glow-rara'; 
                    sparkColorClass = 'rara';
                    break;
                case 'Épica': 
                    glowClass = 'glow-epica'; 
                    sparkColorClass = 'epica';
                    break;
                case 'Lendária': 
                    glowClass = 'glow-lendaria'; 
                    sparkColorClass = 'lendaria';
                    break;
            }

            // Aplica o brilho e a mensagem de sucesso
            if (glowClass) {
                container.classList.add(glowClass);
            }
            successMessage.textContent = 'Item registrado com sucesso!';
            
            // NOVO: Emite as faíscas com a cor correta
            emitirFaiscas(sparkColorClass); 

            // Loga os detalhes no console
            const valor = calcularValorVenda(powerValue, raridade);
            console.log('--- Item Registrado ---');
            console.log(`Nome: ${nomeDoItem}`);
            console.log(`Raridade: ${raridade}`);
            console.log(`Poder: ${powerValue}`);
            console.log(`Valor de Venda (Ouro): ${valor}`);

            // Limpa o formulário
            itemForm.reset();

            // Timer para remover o brilho e a mensagem de sucesso
            setTimeout(() => {
                if (glowClass) {
                    container.classList.remove(glowClass);
                }
                successMessage.textContent = ''; 
            }, 2000); 

        } else {
            console.warn('Validação falhou. O item não foi registrado.');
        }
    });
});
    });
});