import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Jatetxeak } from '../../services/jatetxeak.service';
import { OstalaritzaEstablezimendua } from '../../model/jatetxeak';

@Component({
  selector: 'app-jatetxeak-zerrenda',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './zerrenda.html'
})
export class Zerrenda implements OnInit {
  private jatetxeakService = inject(Jatetxeak);

  jatetxeGuztiak = signal<OstalaritzaEstablezimendua[]>([]);

  herriaBilaketa = signal<string>('');

  iragazitakoJatetxeak = computed(() => {
    const bilaketa = this.herriaBilaketa().trim().toLowerCase();
    const zerrenda = this.jatetxeGuztiak();

    if (!bilaketa) {
      return zerrenda;
    }

    return zerrenda.filter((jatetxea) => {
      const herria = (jatetxea.municipality || jatetxea.locality || '').toLowerCase();
      return herria.includes(bilaketa);
    });
  });

  ikustenDirenKopurua = computed(() => this.iragazitakoJatetxeak().length);

  ngOnInit(): void {
    this.jatetxeakService.guztiak().subscribe((datuak) => {
      this.jatetxeGuztiak.set(datuak);
    });
  }

  eguneratuBilaketa(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.herriaBilaketa.set(input.value);
  }

lortuId(jatetxea: OstalaritzaEstablezimendua): string {
  const zatiak = jatetxea.physicalUrl.split('/');
  const kodea = zatiak[zatiak.length - 2]; 
  return kodea.replace('es_', '');
}

}
