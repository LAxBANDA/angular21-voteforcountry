import { Component, Input, OnInit } from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { SHARED_MODULE } from '../../shared/shared.module';

export type TAlertMessage = 'error' | 'success';

type TIconConfig = {
  name: string;
  color: string;
}

@Component({
  selector: 'app-alert-message',
  templateUrl: './alert-message.component.html',
  styleUrls: ['./alert-message.component.css'],
  imports: [SHARED_MODULE, IconComponent],
})
export class AlertMessageComponent implements OnInit {
  @Input() type: TAlertMessage = 'success';
  @Input() message = '';

  iconConfig: Record<TAlertMessage, TIconConfig> = {
    error: {
      name: 'error',
      color: '#d32f2f',
    },
    success: {
      name: 'check_circle_outline',
      color: 'rgb(63 222 146)',
    },
  };

  icon: TIconConfig = this.iconConfig.success;

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.icon = this.iconConfig[this.type];
  }
}
