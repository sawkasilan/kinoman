import { createElement } from '../render.js';
import { createFilmCardInfo } from './film-card-info-view.js';
import { createFilmCardControl } from './film-card-control-view.js';

const createTemplate = ({filmInfo, comments}) =>
  `<article class="film-card">
 ${createFilmCardInfo(filmInfo, comments.length)}
  ${createFilmCardControl}
    </article>`;


export default class filmCardView {
  constructor(film) {
    this.film = film;
  }

  getTemplate() {
    return createTemplate(this.film);
  }

  getElement() {
    if (!this.element) {
      this.element = createElement(this.getTemplate());
    }

    return this.element;
  }

  removeElement() {
    this.element = null;
  }
}