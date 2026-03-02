import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ResidenceService } from '../services/residence';

import { Router } from '@angular/router';
@Component({
  selector: 'app-add-res-aymen',
  standalone: false,
  templateUrl: './add-res-aymen.html',
  styleUrl: './add-res-aymen.css',
})
export class AddResAymen {

constructor(private ss:ResidenceService,private r:Router){}
  resform!:FormGroup
  ngOnInit(): void {
    this.resform=new FormGroup({
      name:new FormControl(''),
      address:new FormControl(''),
      image:new FormControl(''),
      created_at:new FormControl(new Date),
      updated_at:new FormControl(new Date),
      status:new FormControl('')
    })
  }
  add(){
    console.log(this.resform.value)
    this.ss.Create(this.resform.value).subscribe(()=>
    {
      console.log(this.resform.value)
      this.r.navigate(['/list'])
      console.log("added successfully")
    });
  }
}
