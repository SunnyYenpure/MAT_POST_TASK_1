import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirm',
  templateUrl: './get-confirm.component.html',
  styleUrls: ['./get-confirm.component.scss']
})
export class GetConfirmComponent implements OnInit {
  msg !: string;

  constructor(private matdailogref :MatDialogRef<GetConfirmComponent>,

    @Inject(MAT_DIALOG_DATA)data:string
  ) {
    this.msg=data
   }

  ngOnInit(): void {
  }


  onremove(flag:boolean){
this.matdailogref.close(flag)
  }
}
