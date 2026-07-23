const botaoMensagem = document.getElementById("mensagem");

const botaoExercicio = document.getElementById("exercicio");

const botaoEnviar = document.getElementById("enviarTexto");

const textoUsuario = document.getElementById("textoUsuario");

const resultado = document.getElementById("resultado");

const resultadoRecursos = document.getElementById("resultadoRecursos");

resultado.style.display = "none";

const mensagens = [
    "Você não precisa saber exatamente para onde está indo para começar a sair de onde não quer mais estar.",
    "Descansar também faz parte do caminho. Você não precisa estar produzindo o tempo todo.",
    "Mesmo que hoje pareça difícil, você já enfrentou dias difíceis antes.",
    "Você não está atrasada. Cada pessoa tem seu próprio ritmo.",
    "Não é preciso ter todas as respostas agora.",
    "A vida não precisa fazer sentido hoje para continuar valendo a pena.",
    "Recomeçar aos poucos ainda é recomeçar.",
    "Você não precisa ser excepcional todos os dias. Ser uma pessoa normal já é trabalho suficiente.",
    "O seu valor não aumenta quando você produz mais.",
    "Você não precisa transformar sua dor em algo bonito para que ela tenha sido real.",
    "Errar não transforma automaticamente uma decisão ruim em uma vida ruim.",
    "Você não está parado só porque ainda não chegou onde quer.",
    "Nem toda felicidade precisa ser intensa para ser verdadeira.",
    "Há coisas que só se tornam possíveis depois que você para de exigir que sejam perfeitas.",
    "A vida não precisa ser extraordinária para ser boa.",
    "Nem tudo precisa ser resolvido hoje.",
    "Você pode mudar de rota.",
    "Você não precisa vencer hoje, e está tudo bem.",
    "Você já passou por dias que achou que não conseguiria atravessar.",
    "Não é tarde. Você só não está mais no começo."

];

const exercicios = [
    "Observe ao seu redor e identifique cinco coisas que você consegue ver, quatro que consegue tocar e três que consegue ouvir.",
    "Respire lentamente por um minuto, prestando atenção apenas no movimento da sua respiração.",
    "Escreva três coisas que estão ocupando sua mente neste momento.",
    "Escolha uma pequena tarefa que você pode realizar nos próximos cinco minutos.",
    "Pense em uma situação difícil que você já conseguiu superar.",
    "Escreva tudo o que está preocupando você. Depois, separe o que está e o que não está sob seu controle.",
"Quando um pensamento negativo surgir, pergunte: Que evidências eu tenho de que isso é verdade?",    "Descreva mentalmente o ambiente ao seu redor usando o máximo de detalhes possível.",
    "Escreva uma preocupação e, ao lado, uma ação pequena e possível que você pode tomar sobre ela.",
    "Faça algo pequeno pelo seu corpo agora: beba água, alongue-se, tome banho ou descanse.",
    "Escreva três coisas que aconteceram hoje, mesmo que sejam pequenas ou aparentemente insignificantes."
];

    const respostaDesabafo =
    "Obrigada por compartilhar isso. Você não precisa resolver tudo de uma vez. Tente dar apenas um pequeno passo agora. Este espaço foi feito para você colocar em palavras o que está sentindo e, talvez, compreender melhor os seus sentimentos. Escrever pode ajudar a organizar os pensamentos e trazer um pouco mais de clareza.";
    
   
botaoMensagem.addEventListener("click", function() {
    const indiceAleatorio = Math.floor(Math.random() * mensagens.length);

    resultadoRecursos.innerHTML =
        "<strong>💬 Uma mensagem para você</strong><br><br>" +
        mensagens[indiceAleatorio];

        resultado.style.display = "none";
});

botaoExercicio.addEventListener("click", function() {
    const indiceAleatorio = Math.floor(Math.random() * exercicios.length);

    resultadoRecursos.innerHTML =
        "<strong>🧠 Um exercício para este momento</strong><br><br>" +
        exercicios[indiceAleatorio];

        resultado.style.display = "none";
});

botaoEnviar.addEventListener("click", function() {

    if (textoUsuario.value.trim() === "") {
        resultado.textContent = "Escreva um pouco sobre o que você está sentindo antes de enviar.";
        resultado.style.display = "block";
        return;
    }

    resultado.textContent = respostaDesabafo;

    resultado.style.display = "block";

    textoUsuario.value = "";
});