import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { SidebarComponent } from './components/sidebar/sidebar';

@Component({
selector:'app-root',
standalone:true,

imports:[
RouterOutlet,
SidebarComponent   // ✅ ADD THIS
],

templateUrl:'./app.html'

})
export class AppComponent{}