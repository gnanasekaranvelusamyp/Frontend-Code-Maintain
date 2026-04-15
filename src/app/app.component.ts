import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule], // 👈 இதுதான் important
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  username: string = '';
  password: string = '';

  constructor(private http: HttpClient) {}

  login() {
    const data = {
      username: this.username,
      password: this.password
    };

    this.http.post('https://backend-code-maintain.onrender.com/api/login', data)
      .subscribe({
        next: (res) => {
          console.log(res);
          alert('Login Success ✅');
        },
        error: (err) => {
          console.log(err);
          alert('Login Failed ❌');
        }
      });
  }
}