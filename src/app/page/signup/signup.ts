import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
@Component({
  imports: [RouterLink,FormsModule],
  selector: 'app-signup',
  styleUrl: './signup.css',
  templateUrl: './signup.html',
})
export class Signup {

  username:string='';
  email:string='';
  password:string='';
  cnfpassword:string='';

  constructor(private router:Router){}

  signup(){


    console.log("signup page entered: ");

    if(this.cnfpassword!=this.password){
      console.log("the passwords are not matched");
      return;
      
    }
console.log(this.username);
console.log(this.email);
console.log(this.password);
console.log(this.cnfpassword);
this.router.navigate(['/home']);
  }
}
