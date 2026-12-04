import { Component, computed, inject, signal, OnInit, effect } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';
import { Jatetxeak } from '../../services/jatetxeak.service';

@Component({
  selector: 'app-jatetxeak-zerrenda',
  standalone: true,
  imports: [RouterLink, NgxPaginationModule],
  templateUrl: './zerrenda.html',
})

export class Zerrenda implements OnInit {

  constructor() {
        effect(() => {
      this.herriaIragazkia();
      this.unekoOrria.set(1);
    });
  }

  private jatetxeakService = inject(Jatetxeak);

  jatetxeak = signal<any[]>([]);
  herriaIragazkia = signal<string>('');
  
  unekoOrria = signal<number>(1);
  elementuakOrriko = 10;

  iragazitakoJatetxeak = computed(() => {
    const bilaketa = this.herriaIragazkia().toLowerCase().trim();
    if (!bilaketa) {
      return this.jatetxeak();
    }
    return this.jatetxeak().filter((j) => {
      const herria = (j.municipality || j.locality || '').toLowerCase();
      return herria.includes(bilaketa);
    });
  });

  ikustenDirenKopurua = computed(() => this.iragazitakoJatetxeak().length);

  ngOnInit(): void {
    this.jatetxeakService.guztiak().subscribe({
      next: (datuak) => this.jatetxeak.set(datuak),
      error: (err) => console.error('Errorea datuak kargatzean:', err)
    });
  }

  iragazkiaAldatu(balioa: string): void {
    this.herriaIragazkia.set(balioa);
    this.unekoOrria.set(1);
  }
}
