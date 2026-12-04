import { Component, computed, inject, signal, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';
import { Jatetxeak } from '../../services/jatetxeak.service';

@Component({
  selector: 'app-jatetxeak-zerrenda',
  standalone: true,
  imports: [RouterLink, NgxPaginationModule],
  templateUrl: './zerrenda.html',
})
export class Zerrenda implements OnInit {
  private jatetxeakService = inject(Jatetxeak);
  private router = inject(Router);

  jatetxeak = signal<any[]>([]);

  lurraldeaIragazkia = signal<string>('');
  herriaIragazkia = signal<string>('');
  
  unekoOrria = signal<number>(1);
  elementuakOrriko = 10;

  private normalizatuLurraldea(raw: string | undefined): string {
    if (!raw) return '';
    const garbia = raw.trim().toLowerCase();
    if (garbia.includes('bizkaia')) return 'Bizkaia';
    if (garbia.includes('gipuzkoa')) return 'Gipuzkoa';
    if (garbia.includes('araba') || garbia.includes('álava')) return 'Araba/Álava';
    return raw.trim();
  }

  private normalizatuHerria(raw: string | undefined): string {
    if (!raw) return '';
    const garbia = raw.trim().toLowerCase();
    return garbia.charAt(0).toUpperCase() + garbia.slice(1);
  }

  lurraldeak = computed(() => {
    const multzoa = new Set<string>();
    for (const j of this.jatetxeak()) {
      const lurraldea = this.normalizatuLurraldea(j.territory);
      if (lurraldea) {
        multzoa.add(lurraldea);
      }
    }
    return Array.from(multzoa).sort((a, b) => a.localeCompare(b));
  });

  herriak = computed(() => {
    const lurraldea = this.lurraldeaIragazkia().toLowerCase();
    const multzoa = new Set<string>();

    for (const j of this.jatetxeak()) {
      const jLurraldea = (j.territory || '').toLowerCase();
      if (lurraldea && !jLurraldea.includes(lurraldea)) {
        continue;
      }

      const rawHerria = j.municipality || j.locality;
      const herria = this.normalizatuHerria(rawHerria);
      if (herria) {
        multzoa.add(herria);
      }
    }

    return Array.from(multzoa).sort((a, b) => a.localeCompare(b));
  });

  iragazitakoJatetxeak = computed(() => {
    const lurraldea = this.lurraldeaIragazkia().toLowerCase();
    const herria = this.herriaIragazkia().toLowerCase();

    return this.jatetxeak().filter((j) => {
      const jLurraldea = (j.territory || '').toLowerCase();
      const jHerria = (j.municipality || j.locality || '').toLowerCase();

      const lurraldeaBat = !lurraldea || jLurraldea.includes(lurraldea);
      const herriaBat = !herria || jHerria.includes(herria);

      return lurraldeaBat && herriaBat;
    });
  });

  ikustenDirenKopurua = computed(() => this.iragazitakoJatetxeak().length);

  ngOnInit(): void {
    this.jatetxeakService.guztiak().subscribe({
      next: (datuak) => this.jatetxeak.set(datuak),
      error: (err) => console.error('Errorea datuak kargatzean:', err)
    });
  }

  lurraldeaAldatu(balioa: string): void {
    this.lurraldeaIragazkia.set(balioa);
    this.herriaIragazkia.set('');
    this.unekoOrria.set(1);
  }

  herriaAldatu(balioa: string): void {
    this.herriaIragazkia.set(balioa);
    this.unekoOrria.set(1);
  }

  ausazkoJatetxea(): void {
    const lurraldea = this.lurraldeaIragazkia().toLowerCase();

    const hautagaiak = lurraldea
      ? this.jatetxeak().filter((j) =>
          (j.territory || '').toLowerCase().includes(lurraldea)
        )
      : this.jatetxeak();

    if (hautagaiak.length === 0) return;

    const ausazkoIndizea = Math.floor(Math.random() * hautagaiak.length);
    const aukeratua = hautagaiak[ausazkoIndizea];

    this.router.navigate(['/xehetasuna', aukeratua.id]);
  }
}
