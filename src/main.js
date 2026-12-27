import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
  showLoadMoreButton,
  hideLoadMoreButton,
} from './js/render-functions.js';

const form = document.querySelector('.form');
const input = form.elements['search-text'];
const gallery = document.querySelector('.gallery');
const loadMoreButton = document.querySelector('.load-more');
const suggestions = document.querySelector('.suggestions');

let query = '';
let page = 1;
let latestRequest = 0;

suggestions.addEventListener('click', event => {
  if (!event.target.matches('button')) return;
  input.value = event.target.textContent;
  form.requestSubmit();
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  const searchText = input.value.trim();
  iziToast.destroy();

  if (!searchText) {
    input.value = '';
    input.focus();
    iziToast.warning({
      message: 'Please enter a search term.',
      position: 'topRight',
    });
    return;
  }

  query = searchText;
  input.value = query;
  page = 1;
  clearGallery();
  await loadPage(page);
});

loadMoreButton.addEventListener('click', async () => {
  if (loadMoreButton.disabled) return;
  iziToast.destroy();
  await loadPage(page + 1);
});

async function loadPage(nextPage) {
  const requestId = ++latestRequest;
  hideLoadMoreButton();
  showLoader();

  try {
    const { hits, totalHits } = await getImagesByQuery(query, nextPage);

    // Після нового пошуку попередня відповідь уже не актуальна.
    if (requestId !== latestRequest) return;

    if (hits.length === 0) {
      if (nextPage === 1) {
        iziToast.error({
          message:
            'Sorry, there are no images matching your search query. Please try again!',
          position: 'topRight',
        });
      } else {
        notifyEndOfResults();
      }
      return;
    }

    createGallery(hits);
    // Після помилки повторний клік має завантажити ту саму сторінку.
    page = nextPage;

    if (gallery.childElementCount >= totalHits) {
      notifyEndOfResults();
    } else {
      showLoadMoreButton();
    }

    if (page > 1) {
      const { height: cardHeight } =
        gallery.firstElementChild.getBoundingClientRect();
      window.scrollBy({
        top: cardHeight * 2,
        behavior: 'smooth',
      });
    }
  } catch (error) {
    if (requestId !== latestRequest) return;

    if (nextPage > 1) showLoadMoreButton();

    let message = 'Could not load images. Please try again.';
    if (error.message === 'MISSING_API_KEY') {
      message =
        'Add your Pixabay key in src/js/pixabay-api.js to start searching.';
    } else if (error.response?.status === 429) {
      message = 'Too many requests. Please try again in a minute.';
    }
    iziToast.error({ message, position: 'topRight' });
  } finally {
    if (requestId === latestRequest) hideLoader();
  }
}

function notifyEndOfResults() {
  iziToast.info({
    message: "We're sorry, but you've reached the end of search results.",
    position: 'topRight',
  });
}
