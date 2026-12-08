import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { ApiLoginService } from '@api/services/api-login.service'
import { LoginParam } from "./model/loginParam";
import { BaseModel } from "@api/models/base.model";

@Injectable({
  providedIn: "root",
})
export class LoginService {
  setToken$: BehaviorSubject<string> = new BehaviorSubject("");
  constructor(
    private apiLoginService: ApiLoginService
  ) { }

  login<T>(params: LoginParam): Observable<BaseModel<T>> {
    return this.apiLoginService.login(params);
  }
}