import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';

@Injectable()
export class ApiInterceptor implements HttpInterceptor {

    constructor(
        private cookieService: CookieService,
    ) { }

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        // 在這裡添加攔截邏輯
        const authorization = this.cookieService.get('authorization');

        // 例如，你可以在請求中添加自定義的標頭
        const modifiedRequest = request.clone({
            setHeaders: {
                // 加入 JWT Token
                authorization: authorization,
            }
        });

        // 把修改後的請求傳遞給下一個處理程序
        return next.handle(modifiedRequest);
    }
}
