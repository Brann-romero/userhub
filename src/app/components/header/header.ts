import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  title = 'UserHub';
  subtitle = 'Gestión de Usuarios';
  userCount = 0;

  refreshCount(): void{
    console.log('Refrescando el conteo de usuarios...');
  }
}


