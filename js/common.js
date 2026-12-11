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

document.querySelectorAll('[data-order-delivery]').forEach((delivery) => {
	const toggle = delivery.querySelector('[data-delivery-toggle]');
	const city = delivery.querySelector('[data-delivery-city]');

	function syncCity() {
		city.disabled = !toggle.checked;
		city.required = toggle.checked;
	}

	toggle.addEventListener('change', syncCity);
	window.addEventListener('pageshow', syncCity);
	syncCity();
});






document.querySelectorAll('.account').forEach((account) => {
	const collator = new Intl.Collator('ru', { numeric: true, sensitivity: 'base' });

	function sortRows(body, rows, getValue, direction, compare) {
		const sortedRows = rows.map((row) => ({ row, value: getValue(row) }));

		sortedRows.sort((first, second) => {
			if (first.value === '') return second.value === '' ? 0 : 1;
			if (second.value === '') return -1;

			const result = compare(first.value, second.value);
			return direction === 'desc' ? -result : result;
		});

		body.append(...sortedRows.map(({ row }) => row));
	}

	const ordersBody = account.querySelector('.account-orders__table tbody');
	const originalOrders = Array.from(ordersBody.rows);
	const orderSelects = account.querySelectorAll('[data-order-sort]');

	orderSelects.forEach((select) => {
		select.addEventListener('change', () => {
			orderSelects.forEach((other) => {
				if (other !== select) other.value = '';
			});

			// Строки, которые обработчик успел удалить, обратно не добавляем.
			const rows = originalOrders.filter((row) => row.parentElement === ordersBody);

			if (select.value === '') {
				ordersBody.append(...rows);
				return;
			}

			sortRows(
				ordersBody,
				rows,
				(row) => row.dataset[select.dataset.orderSort] ?? '',
				select.value,
				collator.compare
			);
		});
	});

	const favoritesTable = account.querySelector('.account-favorites__table');
	const favoriteSortButtons = favoritesTable.querySelectorAll('[data-favorite-sort]');

	favoriteSortButtons.forEach((button) => {
		button.addEventListener('click', () => {
			const header = button.closest('th');
			const direction = header.getAttribute('aria-sort') === 'ascending' ? 'desc' : 'asc';
			const previousHeader = favoritesTable.querySelector('th[aria-sort]');
			const body = favoritesTable.tBodies[0];
			const compare = button.dataset.favoriteSort === 'number'
				? (first, second) => Number(first) - Number(second)
				: collator.compare;

			sortRows(body, Array.from(body.rows), (row) => {
				const cell = row.cells[header.cellIndex];
				return cell?.dataset.sortValue ?? cell?.textContent.trim() ?? '';
			}, direction, compare);

			previousHeader?.removeAttribute('aria-sort');
			header.setAttribute('aria-sort', direction === 'asc' ? 'ascending' : 'descending');
		});
	});

	const profile = account.querySelector('.account-profile');
	const profileForm = profile.querySelector('.account-profile__form');
	const profileField = profileForm.elements.namedItem('profile_field');
	const profileValue = profileForm.elements.namedItem('profile_value');
	let currentEditButton;

	profile.addEventListener('click', (event) => {
		const button = event.target.closest('[data-profile-field]');
		if (!button) return;

		if (currentEditButton) currentEditButton.hidden = false;
		currentEditButton = button;

		profileField.value = button.dataset.profileField;
		profileValue.type = button.dataset.inputType ?? 'text';
		profileValue.value = button.parentElement.querySelector('strong').textContent.trim();
		profileValue.setAttribute('aria-label', button.closest('.account-profile__row').querySelector('dt').textContent);

		button.hidden = true;
		button.after(profileForm);
		profileForm.hidden = false;
		profileValue.focus();
	});

	profileForm.querySelector('[data-profile-cancel]').addEventListener('click', () => {
		profileForm.hidden = true;
		currentEditButton.hidden = false;
		currentEditButton.focus();
		currentEditButton = null;
	});
});



document.querySelectorAll('[data-auth-form]').forEach((form) => {
	const consent = form.querySelector('[data-auth-consent]');
	const submit = form.querySelector('[data-auth-submit]');
	const conditionalFields = form.querySelectorAll('[data-client-types]');

	function syncForm() {
		submit.disabled = !consent.checked;

		const clientType = form.elements.namedItem('client_type')?.value;

		conditionalFields.forEach((field) => {
			const isVisible = field.dataset.clientTypes.split(' ').includes(clientType);
			const input = field.querySelector('input');

			field.hidden = !isVisible;
			input.disabled = !isVisible;
			input.required = isVisible;
		});
	}

	form.addEventListener('change', (event) => {
		if (event.target === consent || event.target.name === 'client_type') {
			syncForm();
		}
	});

	form.addEventListener('reset', () => requestAnimationFrame(syncForm));
	window.addEventListener('pageshow', syncForm);

	syncForm();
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
