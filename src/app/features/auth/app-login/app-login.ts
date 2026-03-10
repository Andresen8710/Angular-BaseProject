import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { PasswordModule } from 'primeng/password';
import { AppFloatingConfigurator } from '@/app/layout/component/app-floatingconfigurator/app.floatingconfigurator';
import { AuthService } from '../../services/auth.service';


@Component({
    selector: 'app-login',
    imports: [ReactiveFormsModule, RouterModule, ButtonModule, InputTextModule, PasswordModule, MessageModule, AppFloatingConfigurator],
    templateUrl: './app-login.html',
    styleUrl: './app-login.scss'
})
export class AppLogin {
    private readonly fb = inject(FormBuilder);
    private readonly authService = inject(AuthService);
    private readonly router = inject(Router);

    loading = signal(false);
    errorMessage = signal('');

    form = this.fb.group({
        userName: ['', [Validators.required, Validators.minLength(4)]],
        password: ['', [Validators.required, Validators.minLength(6)]]
    });

    get userName() { return this.form.get('userName')!; }
    get password() { return this.form.get('password')!; }

    login(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        this.loading.set(true);
        this.errorMessage.set('');
        const { userName, password } = this.form.getRawValue();
        this.authService.login({ userName: userName!, password: password! }).subscribe({
            next: () => {
                this.loading.set(false);
                this.router.navigate(['/']);
            },
            error: (err) => {
                this.loading.set(false);
                this.errorMessage.set(err?.error?.message ?? 'Login failed. Please check your credentials.');
            }
        });
    }
}
