import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie';
import { SerieService } from '../serie.service';

@Component({
  selector: 'app-serie-list',
  templateUrl: './serie-list.component.html',
  styleUrls: ['./serie-list.component.css'],
  standalone: false
})
export class SerieListComponent implements OnInit {
  series: Serie[] = [];
  selectedSerie: Serie | null = null;
  averageSeasons: number = 0;

  constructor(private serieService: SerieService) {}

  ngOnInit(): void {
    this.serieService.getSeries().subscribe((data: Serie[]) => {
      this.series = data;
      this.averageSeasons =
        data.length > 0
          ? data.reduce((sum, s) => sum + s.seasons, 0) / data.length
          : 0;
    });
  }

  selectSerie(serie: Serie, event: Event): void {
    event.preventDefault();
    this.selectedSerie = serie;
  }
}
