import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'employ-task-3';

@ViewChild('employform') employform!:NgForm

leavearr=[
 " Maternity",
"Paternity",
"Bereavement",
"Compensatory",
"Study",
"Unpaid",
"Sabbatical",
]

  onsubnmit(){
   if(this.employform.invalid){
    this.employform.control.markAllAsTouched()
   }else{
    this.employform.reset()
   }
  }
}
