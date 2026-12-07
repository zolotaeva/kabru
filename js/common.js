//window.addEventListener('load', function () {
//		setTimeout(() => {
//				document.getElementById('preloader').classList.add('hidden');
//		}, 300); 
//});

// --- SWIPER ---

const promoSwiper = new Swiper(".promo__slider", {
	pagination: {
		el: ".promo__slider .swiper-pagination",
	},
	navigation: {
		nextEl: ".promo__slider .swiper-button-next",
		prevEl: ".promo__slider .swiper-button-prev",
	},
});

const icatalogSwiper = new Swiper(".icatalog__slider", {
	slidesPerView: 5,
	spaceBetween: 10,
	navigation: {
		nextEl: ".icatalog .swiper-button-next",
		prevEl: ".icatalog .swiper-button-prev",
	},
	breakpoints: {
		320: {
			slidesPerView: 1.65,
		},
		575: {
			slidesPerView: 3,
		},
		767: {
			slidesPerView: 4,
		},
		992: {
			slidesPerView: 5,
		},
					
	},
});

document.querySelectorAll('.ipopular__wrap').forEach((wrap) => {
	new Swiper(wrap.querySelector('.ipopular__slider'), {
		slidesPerView: 5,
			spaceBetween: 10,
			navigation: {
					prevEl: wrap.querySelector('.ipopular .swiper-button-prev'),
					nextEl: wrap.querySelector('.ipopular .swiper-button-next'),
			},
	});
});
const similarSwiper = new Swiper(".similar-slider", {
	slidesPerView: 5,
	spaceBetween: 10,
	navigation: {
			prevEl: document.querySelector('.similar .swiper-button-prev'),
			nextEl: document.querySelector('.similar .swiper-button-next'),
	},
});


const brendsSwiper = new Swiper(".ibrends__slider", {
	slidesPerView: 7,
	spaceBetween: 10,
	navigation: {
		nextEl: ".ibrends .swiper-button-next",
		prevEl: ".ibrends .swiper-button-prev",
	},
	breakpoints: {
		320: {
			slidesPerView: 1.65,
		},
		575: {
			slidesPerView: 3,
		},
		767: {
			slidesPerView: 5,
		},
		992: {
			slidesPerView: 7,
		},
					
	},
});


document.querySelectorAll('[data-ifeedback-drop]').forEach((dropZone) => {
	const fileInput = dropZone.querySelector('input[type="file"]');
	const hint = dropZone.querySelector('[data-ifeedback-hint]');
	const filename = dropZone.querySelector('[data-ifeedback-filename]');
	const status = dropZone.parentElement.querySelector('[data-ifeedback-status]');

	function renderFile() {
		const file = fileInput.files[0];

		hint.hidden = Boolean(file);
		filename.hidden = !file;
		filename.textContent = file ? file.name : '';
		status.textContent = '';
	}

	fileInput.addEventListener('change', renderFile);
	fileInput.form.addEventListener('reset', () => requestAnimationFrame(renderFile));

	dropZone.addEventListener('dragover', (event) => {
		if (!event.dataTransfer.types.includes('Files')) return;

		event.preventDefault();
		event.dataTransfer.dropEffect = 'copy';
		dropZone.classList.add('is-dragover');
	});

	dropZone.addEventListener('dragleave', (event) => {
		if (!dropZone.contains(event.relatedTarget)) {
			dropZone.classList.remove('is-dragover');
		}
	});

	dropZone.addEventListener('drop', (event) => {
		event.preventDefault();
		dropZone.classList.remove('is-dragover');

		const files = event.dataTransfer.files;
		if (!files.length) return;

		if (files.length > 1) {
			status.textContent = 'Можно прикрепить один файл за раз.';
			return;
		}

		// Файл попадает в нативный input и отправляется вместе с формой.
		fileInput.files = files;
		fileInput.dispatchEvent(new Event('change', { bubbles: true }));
	});
});

document.addEventListener('click', function (e) {
    const button = e.target.closest('.filter__toggle');

    if (!button) return;

    const item = button.closest('.filter__item');
    const isOpen = item.classList.toggle('is-open');

    button.setAttribute('aria-expanded', isOpen);
});
document.addEventListener('click', (event) => {
  const link = event.target.closest('.product-props__links a[href^="#"]');
  if (!link || !link.hash || event.defaultPrevented) return;
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  const card = link.closest('.product-card');
  if (!card) return;

  const tabs = card.querySelectorAll('[data-bs-toggle="tab"]');
  const tab = Array.from(tabs).find(
    (button) => button.dataset.bsTarget === link.hash
  );

  if (!tab) return;

  event.preventDefault();

  tab.click();
  tab.focus({ preventScroll: true });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  tab.scrollIntoView({
    behavior: reduceMotion ? 'instant' : 'smooth',
    block: 'start',
    inline: 'nearest'
  });
});




















const inewsSwiper = new Swiper(".inews__slider", {
	slidesPerView: 4,
	spaceBetween: 32,
	breakpoints: {
		320: {
			slidesPerView: 1.15,
			spaceBetween: 20,
		},
		575: {
			slidesPerView: 1.65,
		},
		768: {
			slidesPerView: 2,
		},
		992: {
			slidesPerView: 3,
		},
		1199: {
			slidesPerView: 4,
		},
					
	},
});

const ireviewsSwiper = new Swiper(".ireviews__slider", {
	slidesPerView: 3,
	spaceBetween: 32,
	navigation: {
		nextEl: ".ireviews .swiper-button-next",
		prevEl: ".ireviews .swiper-button-prev",
	},
	breakpoints: {
		320: {
			slidesPerView: 1,
			
		},
		575: {
			slidesPerView: 1,
		},
		768: {
			slidesPerView: 2,
		},
		992: {
			slidesPerView: 3,
		},
					
	},
});

const clientsSwiper = new Swiper(".clients-slider", {
	slidesPerView: 6,
	spaceBetween: 1,
	breakpoints: {
		320: {
			slidesPerView: 1.2,
			
		},
		400: {
			slidesPerView: 1.7,
		},
		575: {
			slidesPerView: 2.5,
		},
		768: {
			slidesPerView: 3.2,
		},
		1039: {
			slidesPerView: 3.5,
		},
		1200: {
			slidesPerView: 4.2,
		},
		1540: {
			slidesPerView: 6,
		},
					
	},
});

const productSliderThumbs = new Swiper('.thumbs-slider', {
	spaceBetween: 10,
	freeMode: true,
	slidesPerView: 4.5,
	watchSlidesProgress: true,
	navigation: {
		nextEl: '.thumbs__slide-next',
		prevEl: '.thumbs__slide-prev',
	},
});

const productSliderTop = new Swiper('.main-slider', {
	slidesPerView: 1,
	spaceBetween: 50,
	loop: false,
	navigation: {
			nextEl: '.swiper-button-next',
			prevEl: '.swiper-button-prev',
	},
	thumbs: {
			swiper: productSliderThumbs,
	}
});



// --- FAQ ---

if (document.querySelector(".ifaq__item")) {
	const faqItems = document.querySelectorAll(".ifaq__item");

	faqItems.forEach(item => {
		const question = item.querySelector(".question");
		const answer = item.querySelector(".answer");

		answer.style.maxHeight = "0";
		answer.style.overflow = "hidden";
		answer.style.transition = "max-height 0.4s ease";

		question.addEventListener("click", () => {
			const isActive = item.classList.contains("active");

			// закрываем все открытые
			faqItems.forEach(i => {
				i.classList.remove("active");
				i.querySelector(".answer").style.maxHeight = "0";
			});

			// если кликнули не по активному — открываем
			if (!isActive) {
				item.classList.add("active");
				answer.style.maxHeight = answer.scrollHeight + "px";
			}
		});
	});
}

// --- COOKIE ---

//const cookieBlock = document.querySelector('.cookie');
//const cookieBtn = document.querySelector('.cookie__btn');

// Проверка: есть ли уже согласие
//if (getCookie('cookie_consent') === 'accepted') {
//	cookieBlock.style.display = 'none';
//}

// Обработка клика
//cookieBtn.addEventListener('click', function () {
//	setCookie('cookie_consent', 'accepted', 365);
//	cookieBlock.style.display = 'none';
//});

// Установка cookie
//function setCookie(name, value, days) {
//	const date = new Date();
//	date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
//	document.cookie = `${name}=${value};expires=${date.toUTCString()};path=/`;
//}

// Получение cookie
//function getCookie(name) {
//	const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
//	return match ? match[2] : null;
//}

// functions
//if (document.querySelector('.promo')) {
//	setPaginationPositionPromoSlide();
	
//}

// --- адаптив
// выравнивание в верстке пагинации - слайдер на главной
//function setPaginationPositionPromoSlide() {
//	const promo = document.querySelector('.promo'),
//		promoImageCoords = promo.querySelector('.promo__img').getBoundingClientRect(),
//		promoInfoCoords  = promo.querySelector('.promo__info').getBoundingClientRect(),
//		promoPagination = promo.querySelector('.swiper-pagination'),
//		promoNav = promo.querySelector('.promo__slider-nav');
	
//	promoPagination.style.left = promoImageCoords.width + 91 + "px";
//	if (document.documentElement.clientWidth > 1600) {
//			promoNav.style.left = promoInfoCoords.right - 152 + "px";
//	}
//	if (document.documentElement.clientWidth < 1199 ) {
//		promoPagination.style.left = promoImageCoords.width + 40 + "px";
//	}
//	if (document.documentElement.clientWidth < 767) {
//		promoPagination.style.left =  40 + "px";
//	}
	
//}
//function setBtnMorePosition() {
//	const newsBtn = document.querySelector('.inews__btn');
//	const newsContainer = document.querySelector('.inews .container');
//	const ireviewsBtn = document.querySelector('.ireviews__btn');
//	const ireviewsContainer = document.querySelector('.ireviews .container');
	
//	if (document.querySelector('.inews__btn') && document.documentElement.clientWidth < 575) {
//		newsContainer.append(newsBtn);
//	}
//	if (document.querySelector('.ireviews__btn') && document.documentElement.clientWidth < 575) {
//		ireviewsContainer.append(ireviewsBtn);
//	}
//}
//setBtnMorePosition();


if (document.querySelector('.filter') && document.documentElement.clientWidth < 992) {
	const filter = document.querySelector('.catalog__filter');
	const filterBtnTrigger = document.querySelector('.js-openFilter');
	
	filterBtnTrigger.addEventListener('click', (e) => {
		if (filterBtnTrigger.classList.contains('show')) {
			filterBtnTrigger.classList.remove('show');
			filter.classList.remove('show');
			
		} else {
			filterBtnTrigger.classList.add('show');
			filter.classList.add('show');
		}
	})
	
}
// header drop menu toggle
const catalogToggler = document.querySelector('.js-open-header-catalog');

const closeMenu = document.querySelector('.js-close-menu');

let dropMenu = document.documentElement.clientWidth < 576
  ? document.querySelector('#mobil-menu')
	: document.querySelector('.js-catalog-menu');


if (closeMenu) {
  closeMenu.addEventListener('click', (e) => {
    e.preventDefault();
    closePopupMenu();
  });
}

catalogToggler.addEventListener('click', () => {
  if (dropMenu.classList.contains('show')) {
    closePopupMenu();
  } else {
    openPopupMenu();
  }
});

function openPopupMenu() {
	dropMenu.classList.add('show');
	catalogToggler.classList.add('active');
  dropMenu.style.height = 'auto'; // сначала сбрасываем на auto, чтобы получить корректный scrollHeight
  const fullHeight = dropMenu.scrollHeight;
  dropMenu.style.height = '0px';
  requestAnimationFrame(() => {
    dropMenu.style.height = `${fullHeight}px`;
  });
  document.body.classList.add('show-menu');
}

function closePopupMenu() {
  dropMenu.style.height = `${dropMenu.scrollHeight}px`; // фиксируем текущую высоту
  requestAnimationFrame(() => {
    dropMenu.style.height = '0px';
    dropMenu.classList.remove('show');
		document.body.classList.remove('show-menu');
		catalogToggler.classList.remove('active');
  });
}
	
// Tabs header menu
  const tabs = document.querySelectorAll('.tabs button'),
        tabsContent = document.querySelectorAll('.tab-content .tab-item'),
        tabsParent = document.querySelector('.tabs');
    
  function hideTabContent() {
    tabsContent.forEach(item => {
      item.classList.remove('show', 'active');
    });
    tabs.forEach(item => {
      item.classList.remove('active');
    });
  }
  
  function showTabContent(i = 0) {
    tabsContent[i].classList.add('show', 'active');
    tabs[i].classList.add('active');
  }

  hideTabContent();
  showTabContent();

  tabsParent.addEventListener('click', (event) => {
    const target = event.target;
    console.log(target);
    if (target && target.classList.contains('nav-link')) {
      tabs.forEach((item, i) => {
        if (target == item) {
          hideTabContent();
          showTabContent(i);
        }
      });
    }
	});
	
const mobilCatalogBtn = document.querySelector('.js-open-mobil-catalog');
const mobilCatalogDrop = document.querySelector('.mobil-drop .catalog-drop');
const mobilCatalogLinkParents = document.querySelectorAll('.mobil-drop .catalog-drop .nav-link.parent');
const mobilCatalogLinkBack = document.querySelectorAll('.mobil-drop .catalog-drop .sub-menu .-back');

mobilCatalogLinkParents.forEach(item => {
	item.addEventListener('click', (e) => {
		e.preventDefault();
		item.nextElementSibling.classList.add('active');
	})
})
mobilCatalogLinkBack.forEach(item => {
	item.addEventListener('click', (e) => {
		e.preventDefault();
		item.closest('.sub-menu').classList.remove('active');
	})
})



mobilCatalogBtn.addEventListener('click', () => {
	if (mobilCatalogDrop.classList.contains('show')) {
		
		mobilCatalogDrop.classList.remove('show');
	} else {

		mobilCatalogDrop.classList.add('show');
	}
	
})
window.addEventListener("resize", setPaginationPositionPromoSlide);
window.addEventListener("resize", setBtnMorePosition);

