import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { jokeServices } from '../services/joke.services';

@Component({
  selector: 'app-joke',
  imports: [CommonModule],
  templateUrl: './joke.html',
  styleUrl: './joke.scss',
})
export class Joke {
  jokeSetup: string = ``
  jokePunchline: string = ``
  isLoading : boolean = false
  errorMessage : string = ``
  
  constructor(private  Jokeservice : jokeServices){}
  fetchJoke(){
    this.isLoading = true
    this.errorMessage = ``

    this.Jokeservice.getRandomJoke().subscribe({
      next: (Jokeservice) => {
        this.jokeSetup = Jokeservice.setup
        this.jokePunchline = Jokeservice.punchline
        this.isLoading = false      },
        error: (Jokeservice) => {
          this.errorMessage = `Failed to fetch a joke. please Try again !!`
          this.isLoading = false
          this.jokePunchline = ``
          this.jokeSetup = ``
        } 
    })
}
  }


