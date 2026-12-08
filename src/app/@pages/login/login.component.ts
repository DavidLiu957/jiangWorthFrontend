import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { NbEvaIconsModule } from '@nebular/eva-icons';
import {
    NbButtonModule,
    NbCardModule,
    NbDialogService,
    NbIconModule,
    NbInputModule,
    NbLayoutModule,
    NbSpinnerModule,
} from '@nebular/theme';
import { LoadingService } from '@common/services/loading.service';
// import { SetDeleteCookiesService } from '@common/services/set-delete-cookies.service';
import { LoginService } from './login.service';
import { LoginParam } from './model/loginParam';
import { StatusDialogComponent } from '@components/dialog/statusDialog/statusDialog';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        NbSpinnerModule,
        NbCardModule,
        NbInputModule,
        NbEvaIconsModule,
        NbIconModule,
        NbButtonModule,
        NbLayoutModule,
    ],
    providers: [LoginService],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
    private readonly destroyRef = inject(DestroyRef);

    /** 登入條件 */
    loginForm!: FormGroup;
    public loading = false;
    showPassword = false;

    constructor(
        private fb: FormBuilder,
        private router: Router,
        private loginService: LoginService,
        private loadingService: LoadingService,
        // private setDeleteCookiesService: SetDeleteCookiesService,
        private dialogService: NbDialogService,
    ) {
        this.loadingService
            .getLoading()
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((loading) => {
                this.loading = loading;
            });

        this.registerDetailForm();
    }

    registerDetailForm(): void {
        this.loginForm = this.fb.group({
            username: [''],
            pwd: [''],
        });
    }

    ngOnInit(): void {
        // if (
        //     !this.isEmptyData(this.setDeleteCookiesService.getAuthorization()) &&
        //     !this.isEmptyData(this.setDeleteCookiesService.getUsername())
        // ) {
        //     this.setDeleteCookiesService.deleteCookiesBasicMenu();
        // this.router.navigate(['pages']);
        // }
    }

    async loginBtn(): Promise<void> {
        this.loadingService.open();
        // const params = new LoginParam();
        // params.username = this.loginForm.get('username')?.value ?? '';
        // params.pwd = btoa(this.loginForm.get('pwd')?.value ?? '');

        // try {
        //     const res: any = await firstValueFrom(this.loginService.login(params));
        //     if (res && res.response && res.status) {
        //         await this.setToken(res.response, params.username);
        //         this.router.navigate(['pages']);
        //     } else {
        //         throw new Error(res?.message || '登入失敗');
        //     }
        // } catch (err) {
        //     if (err instanceof Error) {
        //         this.dialogService.open(StatusDialogComponent, {
        //             context: {
        //                 title: err.message,
        //             },
        //         });
        //     }
        //     console.log('%c ^s', 'color:red', '', err);
        // } finally {
        //     this.loadingService.close();
        // }

        try {
            // 模擬等待 2 秒
            await new Promise((resolve) => setTimeout(resolve, 2000));

            // 若要順便測試跳轉到 pages，可取消下面這行註解
            this.router.navigate(['pages']);
        } finally {
            this.loadingService.close();
        }
    }

    setToken(res: any, username: string): Promise<void> {
        return new Promise<void>((resolve) => {
            // this.setDeleteCookiesService.setCookies(res.token, username, res.tokenKBN, res.location);
            resolve();
        });
    }

    getInputType(): string {
        return this.showPassword ? 'text' : 'password';
    }

    isEmptyData(data: any): boolean {
        return data === undefined || data == null || data.length === 0;
    }
}