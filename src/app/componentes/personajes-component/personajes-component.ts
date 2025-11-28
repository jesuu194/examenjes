import { Component, OnInit, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DragonBallService } from '../../servicios/dragonball.service';

@Component({
  selector: 'app-personajes',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './personajes-component.html',
  styleUrls: ['./personajes-component.css']
})
export class PersonajesComponent implements OnInit, AfterViewInit {

  personajes: any[] = [];
  links: any;

  constructor(
    private api: DragonBallService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.personajes = [];
  }

  ngAfterViewInit() {
    this.cargarPersonajes();
  }

  cargarPersonajes(url?: string) {
    const peticion = url
      ? this.api.getByUrl(url)
      : this.api.getPersonajes(1);   
    peticion.subscribe(data => {
      this.personajes = data.items;
      this.links = data.links;

      
      this.cdr.detectChanges();
    });
  }

  siguiente() {
    if (this.links?.next) {
      this.cargarPersonajes(this.links.next);
    }
  }

  anterior() {
    if (this.links?.previous) {
      this.cargarPersonajes(this.links.previous);
    }
  }
}
