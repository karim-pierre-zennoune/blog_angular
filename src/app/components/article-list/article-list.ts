import { Component } from '@angular/core';
import { SearchBar } from "../search-bar/search-bar";
import { MatGridList, MatGridTile } from '@angular/material/grid-list';
import { ArticleThumbnail } from "../article-thumbnail/article-thumbnail";

@Component({
  selector: 'app-article-list',
  imports: [SearchBar, ArticleThumbnail, MatGridList, MatGridTile],
  templateUrl: './article-list.html',
  styleUrl: './article-list.css',
})
export class ArticleList {

}
