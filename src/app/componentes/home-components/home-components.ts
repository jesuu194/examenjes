import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home-components',
  standalone: true,
  imports: [CommonModule, RouterModule],  // ✅ ESTO ES OBLIGATORIO
  templateUrl: './home-components.html',
  styleUrls: ['./home-components.css']
})
export class HomeComponents {}
