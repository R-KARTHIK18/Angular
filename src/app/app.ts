import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './page/header/header';
import { Footer } from './page/footer/footer';

@Component({
  imports: [RouterOutlet,Header,Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Angular22-Learning');

  name: string ="String Interpolation form data binding"
}
