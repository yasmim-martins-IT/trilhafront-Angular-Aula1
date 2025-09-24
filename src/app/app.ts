import { Component, computed, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './Components/header/header';
import { Calculadora } from './Services/Calculadora/calculadora';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet , Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('aula');
  nome =signal('Yasmim')
  disabled = false
  toDos = ["acordar" , "morrer"]

  //injetando o nosso serviço de calculadora
  calculadoraService = inject(Calculadora)
  
  //criando uma propriedade computed ele retorna de acordo com uma outra variavel e cria uma condição perpetua para ela (ele nao é feito para você alterar o valor da variavel) :

    //nesse caso toda vez q ele atualiza o nome ele receve em letra minuscula
  nomeEmLetraMaiuscula = computed(( ) => this.nome().toLowerCase())

  //atribuindo a variavle a algum elemento do nosso html

  img = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS80jjzGatdhpCVjGYD-4rP0_3wlc5gJFbLEA&s"

  //ativado quando acontece o devido evento
  darOi(e : Event){
    e.preventDefault()
    console.log("Oi")
    this.disabled = !this.disabled

    console.log(this.calculadoraService.add(3,5))

    console.log(this.calculadoraService.mult(3,5))
  }

  constructor() {
    //mudando o nome
    this.nome.set("João")
    
    //pegando o nome antigo e colocando ele e me maiuculo (.update pega o ultimo valor armazenado na variavel setada)
    this.nome.update((nomeAntigo) => nomeAntigo.toUpperCase())
  }
}
