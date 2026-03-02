import { Component, OnInit } from '@angular/core';
import { Residence } from '../models/residence';
import { ResidenceService } from '../services/residence';
import { Router } from '@angular/router';

@Component({
  selector: 'app-listres-aymen',
  standalone: false,
  templateUrl: './listres-aymen.html',
  styleUrl: './listres-aymen.css',
})
export class ListresAymen implements OnInit {

  residences: Residence[] = [];
  constructor(private rs:ResidenceService,private r:Router){}
  ngOnInit(): void {
    this.rs.getAll().subscribe((data:any)=>{
      this.residenceList=data
      console.log(this.residenceList)
    })
  }

  residenceList:Residence[]=[]
  delete(id:any){
    this.rs.delete(id).subscribe(()=>{
      this.ngOnInit();
      console.log("deleted")
    })
  }
}
