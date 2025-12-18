import {ChangeDetectionStrategy, Component} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';



@Component({
  selector: 'app-article-thumbnail',
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './article-thumbnail.html',
  styleUrl: './article-thumbnail.css',
})
export class ArticleThumbnail {

}
