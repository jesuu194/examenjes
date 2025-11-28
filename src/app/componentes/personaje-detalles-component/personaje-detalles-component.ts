import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { DragonBallService } from '../../servicios/dragonball.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-personaje-detalles-component',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './personaje-detalles-component.html',
  styleUrls: ['./personaje-detalles-component.css']
})
export class PersonajeDetallesComponent implements OnInit {

  personaje: any = null;

  constructor(
    private route: ActivatedRoute,
    private api: DragonBallService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.api.getPersonaje(Number(id)).subscribe({
        next: (resp) => {
          this.personaje = resp;  
        },
        error: (err) => {
          console.error('Error cargando personaje:', err);
        }
      });
    }
  }
}
