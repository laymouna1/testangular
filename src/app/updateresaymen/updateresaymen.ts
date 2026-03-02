import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ResidenceService } from '../services/residence';
import { Residence } from '../models/residence';

@Component({
  selector: 'app-updateresaymen',
  standalone: false,
  templateUrl: './updateresaymen.html',
  styleUrl: './updateresaymen.css',
})
export class Updateresaymen {
 constructor(private ss:ResidenceService,private r:Router,private act:ActivatedRoute){}
  resform!:FormGroup
  res!:Residence
  id!:any
  ngOnInit(): void {
    this.id=this.act.snapshot.params['id']
    this.resform=new FormGroup({
      name:new FormControl(''),
      address:new FormControl(''),
      image:new FormControl(''),
      created_at:new FormControl(new Date),
      updated_at:new FormControl(new Date),
      status:new FormControl('')

    });
    this.ss.getById(this.id).subscribe((data:any)=>{
      this.res=data;
      this.resform.patchValue(this.res as any)
      console.log(data)
    });
  }
  update(){
    console.log(this.resform.value)
    this.ss.update(this.id,this.resform.value).subscribe(()=>
    {
      console.log(this.resform.value)
      this.r.navigate(['/list'])
      console.log("added successfully")
    });
  }
}