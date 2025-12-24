import { Component, OnInit } from '@angular/core';
import { PostService } from '../../services/post.service';
import { Ipost } from '../../models/posts';
import { SnackbarService } from '../../services/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { PostFormComponent } from '../post-form/post-form.component';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss'],
})
export class PostDashboardComponent implements OnInit {
  postarr: Array<Ipost> = [];
  constructor(
    private _postservice: PostService,
    private _snackbar: SnackbarService,
    private _matdailog: MatDialog
  ) {}

  ngOnInit(): void {
    this.getposts();
  }

  getposts() {
    this._postservice.fetchposts().subscribe({
      next: (res) => {
        console.log(res);
        this.postarr = res.msg.data;
        this._snackbar.opensnackbar(res.msg.msg);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  onmatopen() {
    let configobj = new MatDialogConfig();
    configobj.autoFocus=false
    configobj.disableClose = true;
    configobj.width = '400px';
    let matdailogref = this._matdailog.open(PostFormComponent, configobj);
  }
}
