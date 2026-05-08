import { Component, signal } from '@angular/core';
//import { UserCard } from '../user-card/user-card';
import { User, MOCK_USERS, UserFilter } from '../../models/user.model';

@Component({
  selector: 'app-user-list',
  imports: [],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  Users = signal<User[]>(MOCK_USERS);
  Filter = signal<UserFilter>('all');
}
