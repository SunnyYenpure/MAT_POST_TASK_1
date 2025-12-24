import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Ipost } from '../../models/posts';
import { UuidService } from '../../services/uuid.service';
import { PostService } from '../../services/post.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss'],
})
export class PostFormComponent implements OnInit {
  isInEditMode: boolean = false;
  data!: Ipost;
  @ViewChild('postform') postform!: NgForm;
  userids: Array<number> = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  constructor(
    private _dialogRef: DialogRef,
    private _uuidservice: UuidService,
    private _postservice: PostService,
    private _snackbar: SnackbarService,
    @Inject(MAT_DIALOG_DATA) mesg: Ipost
  ) {
    this.data = mesg;
  }

  ngOnInit(): void {
    this.onPatch();
  }

  onPatch() {
   if(this.data){
     this.isInEditMode = true;
    setTimeout(() => {
      this.postform.form.patchValue(this.data);
    });
   }
  }
  onmatclose() {
    this._dialogRef.close();
  }

  onpostadd() {
    if (this.postform.valid) {
      let post_obj: Ipost = {
        ...this.postform.value,
        id: this._uuidservice.uuid(),
      };
      console.log(post_obj);
      this._postservice.createpost(post_obj).subscribe({
        next: (res) => {
          console.log(res);
          this._snackbar.opensnackbar(res.msg.msg);
          this.postform.reset();
          this._dialogRef.close();
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }

  onUpdate() {
    let updateObj = { ...this.postform.value, id: this.data.id };
    this._postservice.updatepost(updateObj).subscribe({
      next: (res) => {
        console.log(res);
        this._dialogRef.close()
        this.isInEditMode=false
        this._snackbar.opensnackbar(res.msg.msg);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
