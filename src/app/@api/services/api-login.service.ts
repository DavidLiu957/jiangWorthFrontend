import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map } from "rxjs/internal/operators/map";
import { environment } from '../../../environments/environment'
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpClient
} from '@angular/common/http';
import { BaseModel } from '@api/models/base.model';
import { LoginParam } from '@pages/login/model/loginParam';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class ApiLoginService {

  constructor(
    private httpClient: HttpClient,
    private cookieService: CookieService,
  ) { }


  private url = environment.api.host + "/api/login/"

  login<T>(params: LoginParam): Observable<BaseModel<T>> {
    return this.httpClient.post<BaseModel<T>>(this.url, params);
  }

  logout<T>(): Observable<BaseModel<T>> {
    let logOutUrl = this.url + this.cookieService.get('locationKBN') + "/api/security/logout";
    return this.httpClient.get<BaseModel<T>>(environment.api.host + logOutUrl);
  }

}
