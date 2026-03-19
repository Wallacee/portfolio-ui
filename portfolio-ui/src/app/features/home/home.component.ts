import { Component, inject, OnInit } from '@angular/core';
import { UserProfile } from '../../core/models/user-profile.model';
import { UserProfileService } from '../../core/services/user-profile.service';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  imports: [CommonModule],

})
export class HomeComponent implements OnInit {

  userId: string = '87dddecb-e5ad-4c6f-9182-147481592b16';

  profile$!: Observable<UserProfile>;

  constructor(private readonly profileService: UserProfileService) {}

  ngOnInit(): void {
    this.profile$ = this.profileService.getProfile(this.userId);
  }
}
