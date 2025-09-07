//Seleção de Elementos
const generatePasswordButton = document.querySelector('#generate-password'); // pega o botão "Criar senha" pelo id.
const generatedPasswordElement = document.querySelector('#generated-password'); // pega a caixa onde a senha final aparece (a div com o h4).

//Novas funcionalidades
const openCloseGeneratorButton = document.querySelector('#open-generate-password'); // pega o "Clique aqui." que abre/fecha as opções.
const generatePasswordContainer = document.querySelector('#generate-options'); // pega o container com as opções (comprimento, letras, números, símbolos).
const lengthInput = document.querySelector('#length'); // input de quantidade de caracteres.
const lettersInput = document.querySelector('#letters'); // checkbox "letras".
const numbersInput = document.querySelector('#numbers'); // checkbox "números".
const symbolsInput = document.querySelector('#symbols'); // checkbox "símbolos".
const copyPasswordButton = document.querySelector('#copy-password'); // botão "Copiar".

//Função geradores de caracteres
const getLetterLowerCase = () => {
  return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
};
// gera uma letra minúscula aleatória.
// Math.random()*26 -> número entre 0 e 25,999...
// Math.floor(...) -> inteiro 0..25
// +97 -> código ASCII de 'a' (a..z = 97..122)

const getLetterUpperCase = () => {
  return String.fromCharCode(Math.floor(Math.random() * 26) + 65); // gera uma letra maiúscula aleatória (A..Z = 65..90)
};

const getNumber = () => {
  return Math.floor(Math.random() * 10).toString(); // gera um dígito '0'..'9' e converte pra string.
};

const getSymbol = () => {
  const symbols = "(){}[]=<>/,.!@#$%&*+-";
  return symbols[Math.floor(Math.random() * symbols.length)]; // pega um símbolo aleatório da string 'symbols'.
};

// Função principal que monta a senha
const generatePassword = (
  getLetterLowerCase,
  getLetterUpperCase,
  getNumber,
  getSymbol
) => { // recebe as funções geradoras por parâmetro (bom pra testar/mudar depois).

  let password = ""; // string onde a senha vai sendo construída.

  //Segunda versão
  const passwordLength = +lengthInput.value; // o "+" converte o value (string) para número.
  const generators = []; // array que vai guardar as "estratégias" (funções) escolhidas.

  if (lettersInput.checked) {
    generators.push(getLetterLowerCase, getLetterUpperCase); // se "letras" estiver marcado, adiciona gerador de minúsculas e maiúsculas.
  }

  if (numbersInput.checked) {
    generators.push(getNumber); // se "números" estiver marcado, adiciona gerador de dígitos.
  }
  if (symbolsInput.checked) {
    generators.push(getSymbol); // se "símbolos" estiver marcado, adiciona gerador de símbolos.
  }
  console.log(generators.length); // apenas para depuração (ver quantos geradores ativos existem).

  if (generators.length === 0) {
    return;
  }  // se nada estiver marcado, sai sem gerar.

  // ATENÇÃO: declare 'i' com 'let' para evitar variável global.
  for (i = 0; i < passwordLength; i = i + generators.length) {
    // a cada ciclo externo, vamos adicionar 'generators.length' caracteres, por isso o incremento é de generators.length.
    generators.forEach(() => {
      // roda um passo para cada gerador disponível...
      const randomValue =
        generators[Math.floor(Math.random() * generators.length)]();
      // ...mas escolhe aleatoriamente um dos geradores para cada passo e já chama a função escolhida '()' para obter um caractere.

      password += randomValue; // concatena o caractere na senha.
    });
  }

  password = password.slice(0, passwordLength);
  // caso tenha passado do tamanho exato (por causa do passo em blocos), corta a senha para o comprimento desejado.

  generatedPasswordElement.style.display = "block"; // garante que a caixa de senha apareça.

  generatedPasswordElement.querySelector('h4').innerText = password; // escreve a senha gerada dentro do <h4>.
};

//Eventos
generatePasswordButton.addEventListener('click', () => {
  generatePassword(
    getLetterLowerCase,
    getLetterUpperCase,
    getNumber,
    getSymbol
  );
}); // quando clicar no botão "Criar senha" chama a função principal passando os geradores.

openCloseGeneratorButton.addEventListener('click', () => {
  // abre/fecha o painel de opções ao clicar em "Clique aqui."
  generatePasswordContainer.classList.toggle('hide');
}); // alterna a classe 'hide' (display: none).

copyPasswordButton.addEventListener('click', (e) => {
  e.preventDefault(); // previne comportamento padrão (útil caso esteja dentro de form).
  const password = generatedPasswordElement.querySelector('h4').innerText; // pega o texto da senha exibida.

  navigator.clipboard.writeText(password).then(() => {
    // copia para a área de transferência (Clipboard API).
    copyPasswordButton.innerText = "Senha copiada com sucesso!"; // feedback visual ao usuário.

    setTimeout(() => {
      copyPasswordButton.innerText = "Copiar";
    }, 1000); // depois de 1s, volta o texto do botão para "Copiar".
  })
});