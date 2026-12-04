import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Jatetxeak } from '../../services/jatetxeak.service';
import { OstalaritzaEstablezimendua } from '../../model/jatetxeak';

@Component({
  selector: 'app-jatetxea-xehetasuna',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './xehetasuna.html'
})
export class Xehetasuna implements OnInit {
  private route = inject(ActivatedRoute);
  private jatetxeakService = inject(Jatetxeak);

  jatetxea = signal<OstalaritzaEstablezimendua | null>(null);
  kargatzen = signal<boolean>(true);
  errorea = signal<boolean>(false);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.jatetxeakService.bat(id).subscribe({
        next: (datuak) => {
          this.jatetxea.set(datuak);
          this.kargatzen.set(false);
        },
        error: () => {
          this.errorea.set(true);
          this.kargatzen.set(false);
        }
      });
    } else {
      this.errorea.set(true);
      this.kargatzen.set(false);
    }
    
  }
  
  irekiWebgunea(url: string | undefined): void {
  if (!url || !url.trim()) return;
  const urlOsoa = url.startsWith('http://') || url.startsWith('https://')
    ? url
    : `https://${url}`;
  window.open(urlOsoa, '_blank', 'noopener,noreferrer');
}

irekiMapa(lat: string | undefined, lon: string | undefined): void {
  if (!lat?.trim() || !lon?.trim()) return;
  const url = `https://google.com{lat.trim()},${lon.trim()}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}


}
