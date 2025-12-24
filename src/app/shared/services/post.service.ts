import { Injectable } from '@angular/core';
import { Ipost } from '../models/posts';
import { Observable, of } from 'rxjs';
import { Iresponse } from '../models/response';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  postsArray: Array<Ipost> = [
    {
      id: '1',
      userId: 101,
      title: 'Angular Basics',
      content:
        'Angular is a powerful front-end framework used to build single-page applications. It provides features like components, modules, and two-way data binding that make development faster and more structured.',
    },
    {
      id: '2',
      userId: 102,
      title: 'Components in Angular',
      content:
        'Components are the core building blocks of an Angular application. Each component consists of a template, styles, and logic that together control a specific part of the user interface.',
    },
    {
      id: '3',
      userId: 101,
      title: 'Services & DI',
      content:
        'Services are used to handle business logic and reusable functionality in Angular. Dependency Injection allows services to be easily shared across components in a clean and efficient way.',
    },
    {
      id: '4',
      userId: 103,
      title: 'Angular Routing',
      content:
        'Angular routing enables navigation between different views or pages within a single-page application. It maps URLs to components and improves the overall user experience.',
    },
    {
      id: '5',
      userId: 104,
      title: 'Angular Material',
      content:
        'Angular Material provides a set of reusable UI components based on Material Design guidelines. It helps developers build modern, responsive, and visually consistent applications',
    },
  ];
  post: any;

  constructor() {}

  //fetch functionality

  fetchposts(): Observable<Iresponse<Ipost[]>> {
    return of({
      success: true,
      msg: {
        msg: 'All Posts Fetch Succesfully...!!',
        data: this.postsArray,
      },
    });
  }

  //create functionality

  createpost(post: Ipost): Observable<Iresponse<Ipost>> {
    this.postsArray.unshift(post);
    return of({
      success: true,
      msg: {
        msg: `The Post With id ${post.id} Added succesfully..!!`,
        data: this.post,
      },
    });
  }
// update functionality

updatepost(obj:Ipost):Observable<Iresponse<Ipost>>{
  let getindex=this.postsArray.findIndex(p=>p.id===obj.id)
  this.postsArray[getindex]=obj
  return of({
     success: true,
      msg: {
        msg: `The Post With id ${obj.id} Added succesfully..!!`,
        data: obj
      },
  })
}

  // remove functionality

  removepost(id: string): Observable<Iresponse<Ipost>> {
    let getindex = this.postsArray.findIndex((p) => p.id === id);

    let post = this.postsArray.splice(getindex, 1);
    return of({
      success: true,
      msg: {
        msg: `The Post With id ${id} Added succesfully..!!`,
        data: post[0],
      },
    });
  }

  
}
