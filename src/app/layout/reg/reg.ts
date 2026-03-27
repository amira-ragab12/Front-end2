// import { Component } from '@angular/core';
// import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { ICanComponentDeactivate } from '../../core/models/canDeactivate.model';

// @Component({
//   selector: 'app-reg',
//   imports: [ReactiveFormsModule],
//   templateUrl: './reg.html',
//   styleUrl: './reg.css',
// })
// export class Reg implements ICanComponentDeactivate{

//   canDeactivate(){
//     if(this.signUpForm.dirty){
//       return confirm('Are do you want to leave without complete the signup form? ')
//     }
//     return true ;
//   }
//   signUpForm:FormGroup = new FormGroup({

// name:new FormControl(''),
//   email:new FormControl(''),
//   password:new FormControl('')
//   })

// onSubmit(){
// console.log(this.signUpForm.value);

//   //this.signUpForm.reset();


// }
// }



import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ICanComponentDeactivate } from '../../core/models/canDeactivate.model';

@Component({
  selector: 'app-reg',
  templateUrl: './reg.html',
  styleUrls: ['./reg.css'],
  imports: [ReactiveFormsModule]
})
export class Reg implements ICanComponentDeactivate {

  signUpForm: FormGroup = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    password: new FormControl('')
  });

  canDeactivate() {
    if (this.signUpForm.dirty) {
      return confirm('Are you sure you want to leave without completing the signup form?');
    }
    return true;
  }

  onSubmit() {
    console.log(this.signUpForm.value);
    // this.signUpForm.reset();
  }
}
