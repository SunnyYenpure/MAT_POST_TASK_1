import { Component, Input, OnInit } from '@angular/core';
import { Ipost } from '../../models/posts';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { PostService } from '../../services/post.service';
import { PostFormComponent } from '../post-form/post-form.component';
import { config } from 'rxjs';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss'],
})
export class PostCardComponent implements OnInit {
  @Input() postobj!: Ipost;

  constructor(
    private _matdailog: MatDialog,
    private _postservice: PostService
  ) {}
  ngOnInit(): void {}

  onEdit(obj:Ipost){

    let config = new MatDialogConfig
        config.autoFocus=false
    config.disableClose = true;
    config.width = "400px";
    config.data = obj
    this._matdailog.open(PostFormComponent,config)

  }

  onremovepost() {
    let matconfig = new MatDialogConfig();
    matconfig.data = `Are you sure You want to remove this post with id <strong>${this.postobj.id}</strong> removed succesfully ..!!`;
    matconfig.width = '350px';
    matconfig.disableClose = true;
    let matdailogref = this._matdailog.open(GetConfirmComponent, matconfig);
    matdailogref.afterClosed().subscribe((flag) => {
      console.log(flag);
      if (flag) {
        this._postservice.removepost(this.postobj.id);
      }
    });
  }
}
