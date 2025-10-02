import sortView from '../view/sort-view.js';
import filmsView from '../view/films-view.js';
import filmsListView from '../view/films-list-view.js';
import filmsListContainerView from '../view/films-list-container-view.js';
import buttonShowMoreView from '../view/film-showmore-view.js';
import filmsCardView from '../view/film-card-view.js';
import FilmDetailsView from '../view/film-details-view.js';

import { render } from '../render.js';
import { FILM_COUNT } from '../const.js';

export default class FilmsPresenter {
  sortComponent = new sortView();
  filmsComponent = new filmsView();
  filmsListComponent = new filmsListView();
  filmsListContainer = new filmsListContainerView();
  btnMore = new buttonShowMoreView();

  init = (container, filmsModel, commentsModel) => {
    this.container = container;
    this.filmsModel = filmsModel;
    this.commentsModel = commentsModel;

    this.films = [...filmsModel.get()];

    render(this.sortComponent, this.container);
    render(this.filmsComponent, this.container);
    render(this.filmsListComponent, this.filmsComponent.getElement());
    render(this.filmsListContainer, this.filmsListComponent.getElement());

    for (let i = 0; i < FILM_COUNT; i++) {
      render(new filmsCardView(this.films[i]), this.filmsListContainer.getElement());
    }
    render(this.btnMore, this.filmsListComponent.getElement());

    const comments = [...this.commentsModel.get(this.films[0])];

    render(new FilmDetailsView(this.films[0], comments), this.container.parentElement);
  };

}
