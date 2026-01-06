import { Component, Input, input, OnInit } from '@angular/core';

@Component({
  selector: 'app-post',
  imports: [],
  templateUrl: './post.html',
  styleUrl: './post.scss',
})
export class Post implements OnInit {
  @Input() post!:{title: string , body: string}
  randomPhotoUrl ! : string

  ngOnInit(): void {
    this.generateRandomPhoto()
    
  }
  private generateRandomPhoto() : void {
    const Randomseed = this.generateRandomNumber(1000)
  }
  private generateRandomNumber(max:number): number {
    return Math.floor(Math.random() * max)
  }
}
