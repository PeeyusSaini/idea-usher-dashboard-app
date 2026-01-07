import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoaderService } from '../../../core/services/loader.service';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.scss']
})
export class LoaderComponent {

    loaderService = inject(LoaderService);

  loading$ = this.loaderService.loading$;

  constructor(private loader: LoaderService) {}
}
