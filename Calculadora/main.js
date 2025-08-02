//função: define uma lista de ações que serão executadas quando a função for chamada. A palavra reservada para criar uma função em JavaScript é function

function insert(num){ 
   //Variável é um espaço na memória que armazena uma informação para uso posterior. Ao nomeá-la evite: n/s e letras maiúsculas no início, espaço entre palavras(use_ ou camelCase) e acentuação.
   //Captura o conteúdo atual exibido no elemento do html cujo id é 'Resultado' e armazena na variável número
   var numero = document.getElementById('resultado').innerHTML;
   document.getElementById('resultado').innerHTML = numero + num;

   //verificando se existem dois operadoress iguais na tela//
   //criando uma varavél abaixo//
   //var valorAtual = resultado.innerHTML;
   var ultimoCaracter = numero.slice(-1);
   //criando uma lista que pode armazenar os operadores que eu não quero que se repita//
   //Uma lista é uma estrutura similar a variavél porem armarzenar mais de uma informação, sua criação diferencia-se pelos [] apos o sinal de igual//
   var op = ['+','-','/','.'];
   //colocando uma condição desses operadores//
   if(op.includes(num)){

      if(op.includes(ultimoCaracter)){


         resultado.innerHTML = numero.slice(0,-1)+num;
         return;
         
      }
   }
   resultado.innerHTML = numero + num;

 }
     
 function clean(){
    //Função para limpar o conteúdo da tela da calculadora
    //Define o conteúdo do elemento resultado como uma string vazia, limpando a tela
    document.getElementById('resultado').innerHTML ="";
 }

 function back(){
//Função para apagar o último caracter digitado na tela da calculadora.//
// a palavra (resultado e o id que colocamos no html)//
var resultado = document.getElementById('resultado').innerHTML;
document.getElementById('resultado').innerHTML = resultado.substring(0,resultado.length-1 );
//Exemplo se no resultado estiver = 7+1545  =7+154  vai sair o ultimo numero que é o 5//
 }

 //criando a função de calcular da calculadora//
 function calcular(){
   var resultado = document.getElementById('resultado').innerHTML;

   if('resultado'){
      //executa se tiver algo digitado no seu resultado, ou seja  se a condição for verdadeira//
      //função eval atribuída ao elemento resultado , vai avaliar a expressão matematica e exibir o resultado na tela na string que extrair os numeros e fazer as contas//
     document.getElementById('resultado').innerHTML = eval(resultado); 
   }

   else{
      //executa caso a condição for falsa//
      document.getElementById('resultado').innerHTML = 'Erro';
   }
 }