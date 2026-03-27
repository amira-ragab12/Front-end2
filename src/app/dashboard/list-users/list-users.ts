import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { UserService } from '../../core/services/user-service';
import { IUser } from '../../core/models/user.model';

@Component({
  selector: 'app-list-users',
  imports: [],
  templateUrl: './list-users.html',
  styleUrl: './list-users.css',
})
export class ListUsers implements OnInit {
  constructor(private _userService: UserService, private _cdr: ChangeDetectorRef) {}

  users!: IUser[]
  ngOnInit(): void {

    this._userService.getAllUsers().subscribe(res => {
      this.users = res.data
      console.log('data: ',res.data)

      this._cdr.detectChanges();
    })
  }
}
