import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink,FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
 username: string = '';
password: string = '';
constructor(private router:Router){}
login(){
  console.log("enter in logins ");
  console.log('Username:', this.username);
  console.log('Password:', this.password);
  this.router.navigate(['/home']);

}
}
