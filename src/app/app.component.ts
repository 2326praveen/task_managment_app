import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  

  name = "";
  course = "";
  output = {
    name: "",
    course: ""
  }
  handleButtonClick() {
    this.output.name = this.name;
    this.output.course = this.course;
  }
}
