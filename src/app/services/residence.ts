import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Residence } from '../models/residence';

@Injectable({
  providedIn: 'root'
})
export class ResidenceService {
constructor( private http:HttpClient) { }

 getAll():Observable<Residence[]>{
    return this.http.get<Residence[]>('http://localhost:3000/residences')
  }
  getById(id:any){
    return this.http.get('http://localhost:3000/residences'+'/'+id)
  }
     delete(id:any):Observable<Residence>{
    return this.http.delete<Residence>('http://localhost:3000/residences'+'/'+id)
  }

   Create(sugg:Residence):Observable<Residence>{
    return this.http.post<Residence>('http://localhost:3000/residences',sugg)
  }

   update(id:any,sugg:Residence){
    return this.http.put('http://localhost:3000/residences'+'/'+id,sugg)
  }
}