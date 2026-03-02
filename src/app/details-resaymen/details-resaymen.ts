import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ResidenceService } from '../services/residence';

@Component({
  selector: 'app-details-resaymen',
  standalone: false,
  templateUrl: './details-resaymen.html',
  styleUrl: './details-resaymen.css',
})
export class DetailsResaymen {
residence: any;
  id: any;

  constructor(
    private route: ActivatedRoute,
    private service: ResidenceService
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.params['id'];

    this.service.getById(this.id).subscribe(data => {
      this.residence = data;
    });
  }
}
