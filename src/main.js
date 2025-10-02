import { render } from './render.js';
import headerProfileView from './view/header-profile-view.js';
import filterView from './view/filter-view.js';
import footerStatisticsView from './view/footer-statistics-view.js';
import FilmsPresenter from './presenter/films-presenter.js';
import FilmsModel from './model/films-model.js';
import CommentsModel from './model/comments-model.js';

const header = document.querySelector('.header');
const main = document.querySelector('.main');
const footer = document.querySelector('.footer');

const filmsPresenter = new FilmsPresenter();

const filmsModel = new FilmsModel();
const commentsModel = new CommentsModel(filmsModel);

render(new headerProfileView(), header);
render(new filterView(), main);
render(new footerStatisticsView(), footer);

filmsPresenter.init(main, filmsModel, commentsModel);
