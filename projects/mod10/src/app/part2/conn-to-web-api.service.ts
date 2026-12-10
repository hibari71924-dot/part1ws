import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { WeatherForecast } from './weather-forecast';

@Injectable({
  providedIn: 'root'
})
export class ConnToWebAPIService {
  rootUrl = "http://localhost:5151/wf";
  http = inject(HttpClient);

  constructor() { }

  // GetSummary(id: string) {
  //   // this.http.get(`${this.rootUrl}/${id}`,{responseType: 'text'})
  //   // .subscribe(
  //   //   resp=>console.log("GetSummary result:",resp  )
  //   // );
  //   this.http.get(`${this.rootUrl}/${id}`,{responseType: 'text'})
  //   .subscribe(
  //     {
  //       next: resp=>console.log("GetSummary result:",resp  ),
  //       error: err=>console.log("GetSummary error:",err  ),
  //       complete: ()=>console.log("GetSummary complete")
  //     }
  //   );
  // }

  GetSummary(id: number): Observable<string> {
    return this.http.get(`${this.rootUrl}/${id}`, { responseType: 'text' });
  }

  GetWeatherForecast(): Observable<WeatherForecast[]> {
    return this.http.get<WeatherForecast[]>(`${this.rootUrl}`);
  }

  GetYMDBody(y: number, m: number, d: number) {
    return this.http.get(`${this.rootUrl}/${y}/${m}/${d}`,
      { observe: 'body', responseType: 'text' }
    );
  }


  GetYMDResp(y: number, m: number, d: number) {
    return this.http.get(`${this.rootUrl}/${y}/${m}/${d}`,
      { observe: 'response', responseType: 'text' }
    );
  }

  POSTWF(wf: WeatherForecast) {
    return this.http.post(`${this.rootUrl}`, wf, { responseType: 'text' });
  }


}
