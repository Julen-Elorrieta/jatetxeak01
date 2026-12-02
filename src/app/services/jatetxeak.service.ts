import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OstalaritzaEstablezimendua } from '../model/jatetxeak';

@Service()
export class Jatetxeak {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:3000/locations';

    guztiak(): Observable<OstalaritzaEstablezimendua[]> {
        return this.http.get<OstalaritzaEstablezimendua[]>(this.apiUrl);
    }

    bat(id: string | number): Observable<OstalaritzaEstablezimendua> {
        return this.http.get<OstalaritzaEstablezimendua>(`${this.apiUrl}/${id}`);
    }
}
