//window.addEventListener('load', function () {
//		setTimeout(() => {
//				document.getElementById('preloader').classList.add('hidden');
//		}, 300); 
//});
document.addEventListener("DOMContentLoaded", (event) => {

	Fancybox.bind("[data-fancybox]", {
  // Your custom options
	});
	
	// --- Drag-and-drop --- start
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
	// --- Drag-and-drop --- end


	// --- left catalog filter  --- start
	function updateOptions(group) {
		const search = group.querySelector('[data-filter-search]');
		const more = group.querySelector('[data-filter-more]');
		const empty = group.querySelector('[data-filter-empty]');
		const options = Array.from(group.querySelectorAll('.filter__option'));
		const query = search.value.trim().toLocaleLowerCase('ru');
		const expanded = more.getAttribute('aria-expanded') === 'true';
		const limit = Number(group.dataset.filterLimit);
		let matches = 0;

		options.forEach((option, index) => {
				const label = option.querySelector('.filter__option-text').textContent.toLocaleLowerCase('ru');
				const matchesQuery = label.includes(query);
				const checked = option.querySelector('.filter__checkbox').checked;

				if (matchesQuery) matches += 1;

				option.hidden = query
						? !matchesQuery
						: !expanded && index >= limit && !checked;
		});

		const hasHiddenOptions = options.some((option) => option.hidden);
		more.hidden = Boolean(query) || (!expanded && !hasHiddenOptions);
		more.textContent = expanded ? 'свернуть' : 'посмотреть всё';
		empty.hidden = matches > 0;
	}
	function updatePrice(price, control) {
			const lower = price.querySelector('[data-price-range="min"]');
			const upper = price.querySelector('[data-price-range="max"]');
			const boundMin = Number(lower.min);
			const boundMax = Number(upper.max);

			if (control?.matches('[data-price-field]')) {
					const range = control.dataset.priceField === 'min' ? lower : upper;
					if (Number.isFinite(control.valueAsNumber)) range.value = control.value;
			}

			if (lower.valueAsNumber > upper.valueAsNumber) {
					if (control?.dataset.priceRange === 'max' || control?.dataset.priceField === 'max') {
							upper.value = lower.value;
					} else {
							lower.value = upper.value;
					}
			}

			price.querySelector('[data-price-field="min"]').value = lower.value;
			price.querySelector('[data-price-field="max"]').value = upper.value;

			const width = boundMax - boundMin;
			const start = width > 0 ? (lower.valueAsNumber - boundMin) / width : 0;
			const end = width > 0 ? (upper.valueAsNumber - boundMin) / width : 0;
			price.style.setProperty('--range-start', start * 100 + '%');
			price.style.setProperty('--range-end', end * 100 + '%');
	}
	document.addEventListener('click', (event) => {
			const toggle = event.target.closest('.filter .filter__toggle');
			if (toggle) {
					const item = toggle.closest('.filter__item');
					const panel = document.getElementById(toggle.getAttribute('aria-controls'));
					if (!item || panel?.parentElement !== item) return;

					const opened = item.classList.toggle('is-open');
					toggle.setAttribute('aria-expanded', String(opened));
					if (!opened && panel.contains(document.activeElement)) toggle.focus();
					panel.inert = !opened;
					return;
			}

			const more = event.target.closest('.filter [data-filter-more]');
			if (more) {
					const group = more.closest('[data-filter-limit]');
					more.setAttribute('aria-expanded', String(more.getAttribute('aria-expanded') !== 'true'));
					updateOptions(group);
					if (more.hidden) group.querySelector('[data-filter-search]').focus();
			}
	});
	document.addEventListener('input', (event) => {
			const control = event.target;
			if (control.matches('.filter [data-filter-search]')) {
					updateOptions(control.closest('[data-filter-limit]'));
			}

			if (control.matches('.filter [data-price-range]')) {
					updatePrice(control.closest('.filter__price'), control);
			}
	});
	document.addEventListener('change', (event) => {
			const control = event.target;
			if (control.matches('.filter [data-price-field]')) {
					updatePrice(control.closest('.filter__price'), control);
			}

			if (control.matches('.filter [data-filter-limit] .filter__checkbox')) {
					const group = control.closest('[data-filter-limit]');
					updateOptions(group);
					if (control.closest('.filter__option').hidden && document.activeElement === control) {
							group.querySelector('[data-filter-more]').focus();
					}
			}
	});

	document.addEventListener('keydown', (event) => {
			if (event.key === 'Enter' && !event.isComposing && event.target.matches('.filter [data-filter-search]')) {
					event.preventDefault();
			}
	});

	document.querySelectorAll('.filter [data-filter-limit]').forEach(updateOptions);
	document.querySelectorAll('.filter .filter__price').forEach((price) => updatePrice(price));
	
	// --- left catalog filter  --- end


	// --- product detail tabs  --- start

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
	// --- product detail tabs  --- end

	// --- account tabs  --- start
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
	// --- account tabs  --- end

	// --- order-delivery  --- start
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
	// --- order-delivery  --- end

	// --- auth-form  --- start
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
	// --- auth-form  --- end

	// --- catalog tags & categoty mobile --- start
	const catalog = document.querySelector('.catalog--brands');

	if (catalog) {
		const industries = catalog.querySelector('#catalog-brands-industries');
		const moreButton = industries.querySelector('.catalog__industry-more');

		if (industries.querySelectorAll('[data-industry]').length > 5) {
			industries.dataset.collapsed = '';
			moreButton.hidden = false;

			moreButton.addEventListener('click', () => {
				const expanded = !industries.toggleAttribute('data-collapsed');
				moreButton.setAttribute('aria-expanded', String(expanded));
				moreButton.textContent = expanded ? 'Свернуть' : 'Ещё ···';
			});
		}

		const categories = catalog.querySelector('#catalog-brands-categories');
		const categoriesButton = catalog.querySelector('.catalog__category-toggle');
		const currentCategory = categories.querySelector('.nav-link.active');

		if (currentCategory) {
			const label = currentCategory.textContent.trim();
			categoriesButton.querySelector('span').textContent = label;
			categoriesButton.setAttribute('aria-label', `Категории: ${label}`);
		}

		categoriesButton.hidden = false;
		categoriesButton.addEventListener('click', () => {
			const expanded = categoriesButton.getAttribute('aria-expanded') === 'true';
			categoriesButton.setAttribute('aria-expanded', String(!expanded));
		});

		const toolbar = catalog.querySelector('.catalog__toolbar > .catalog-toolbar-row');
		const desktopSlot = toolbar.parentElement;
		const modal = document.getElementById('catalogBrandsSortModal');
		const mobileSlot = modal.querySelector('[data-catalog-modal-body]');
		const desktop = window.matchMedia('(min-width: 992px)');

		modal.addEventListener('show.bs.modal', () => {
			mobileSlot.append(toolbar);
		});

		modal.addEventListener('hidden.bs.modal', () => {
			desktopSlot.append(toolbar);
		});

		const closeOnDesktop = () => {
			if (desktop.matches && modal.classList.contains('show')) {
				bootstrap.Modal.getInstance(modal)?.hide();
			}
		};

		desktop.addEventListener('change', closeOnDesktop);
		modal.addEventListener('shown.bs.modal', closeOnDesktop);

		const products = catalog.querySelector('#catalog-products');
		const viewButtons = toolbar.querySelectorAll('[data-set-view]');

		viewButtons.forEach((button) => {
			button.addEventListener('click', () => {
				products.dataset.view = button.dataset.setView;
				viewButtons.forEach((viewButton) => {
					viewButton.setAttribute('aria-pressed', String(viewButton === button));
				});
			});
		});
	}
	// --- catalog tags & categoty mobile --- end


	// Реквизиты — мобильный список предприятий
	document.querySelectorAll('[data-requisites-companies]').forEach((companies) => {
		const picker = companies.querySelector('.requisites__picker');
		const toggle = picker.querySelector('.requisites__picker-toggle');
		const logo = toggle.querySelector('img');
		const tabs = companies.querySelector('.requisites__tabs');
		const mobile = window.matchMedia('(max-width: 575.98px)');

		if (!window.bootstrap?.Tab) return;

		function updateCompany(tab) {
			const image = tab?.querySelector('img');
			if (!image) return;

			logo.src = image.src;
			toggle.setAttribute('aria-label', 'Выберите предприятие: ' + image.alt);
		}

		function setOpen(open) {
			toggle.setAttribute('aria-expanded', String(open));
			companies.classList.toggle('is-open', open);
		}

		function isOpen() {
			return mobile.matches && companies.classList.contains('is-open');
		}

		function updateViewport() {
			if (mobile.matches && tabs.contains(document.activeElement)) {
				toggle.focus();
			}

			setOpen(false);
			tabs.setAttribute('aria-orientation', mobile.matches ? 'vertical' : 'horizontal');
		}

		updateCompany(tabs.querySelector('.requisites__tab.active'));
		picker.hidden = false;
		companies.classList.add('is-ready');
		updateViewport();

		mobile.addEventListener('change', updateViewport);

		toggle.addEventListener('click', () => setOpen(!isOpen()));

		tabs.addEventListener('shown.bs.tab', (event) => {
			updateCompany(event.target);
		});

		tabs.addEventListener('click', (event) => {
			if (!isOpen() || !event.target.closest('.requisites__tab')) return;

			toggle.focus();
			setOpen(false);
		});

		companies.addEventListener('keydown', (event) => {
			if (event.key !== 'Escape' || !isOpen()) return;

			event.preventDefault();
			toggle.focus();
			setOpen(false);
		});

		document.addEventListener('click', (event) => {
			if (isOpen() && !companies.contains(event.target)) setOpen(false);
		});

		companies.addEventListener('focusout', (event) => {
			if (isOpen() && event.relatedTarget && !companies.contains(event.relatedTarget)) {
				setOpen(false);
			}
		});
	});

	document.querySelectorAll('[data-auth-login]').forEach((form) => {
		const consent = form.querySelector('[data-auth-consent]');
		const submit = form.querySelector('[data-auth-submit]');

		const syncConsent = () => {
			submit.disabled = !consent.checked;
		};

		syncConsent();
		consent.addEventListener('change', syncConsent);
		form.addEventListener('reset', () => requestAnimationFrame(syncConsent));
		form.closest('.auth-modal').addEventListener('shown.bs.modal', syncConsent);
	});


});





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
	pagination: {
		el: ".icatalog .swiper-pagination",
	},
	breakpoints: {
		320: {
			slidesPerView: 2,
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
		pagination: {
			el: ".ipopular .swiper-pagination",
		},
		breakpoints: {
			320: {
				slidesPerView: 1,
			},
			450: {
				slidesPerView: 2,
			},
			768: {
				slidesPerView: 3,
			},
			990: {
				slidesPerView: 4,
			},
			1199: {
				slidesPerView: 5,
			},
		}
	});
});
const similarSwiper = new Swiper(".similar-slider", {
	slidesPerView: 5,
	spaceBetween: 10,
	navigation: {
			prevEl: document.querySelector('.similar__nav .swiper-button-prev'),
			nextEl: document.querySelector('.similar__nav .swiper-button-next'),
	},
	
		pagination: {
			el: ".similar .swiper-pagination",
		},
		breakpoints: {
			320: {
				slidesPerView: 1,
			},
			450: {
				slidesPerView: 2,
			},
			768: {
				slidesPerView: 3,
			},
			990: {
				slidesPerView: 4,
			},
			1199: {
				slidesPerView: 5,
			},
		}
});


const ibrendsSwiper = new Swiper(".ibrends__slider", {
	slidesPerView: 7,
	spaceBetween: 10,
	navigation: {
		nextEl: ".ibrends .swiper-button-next",
		prevEl: ".ibrends .swiper-button-prev",
	},
	pagination: {
			el: ".ibrends .swiper-pagination",
	},
	breakpoints: {
		320: {
			slidesPerView: 2,
		},
		575: {
			slidesPerView: 3,
		},
		767: {
			slidesPerView: 4,
		},
		992: {
			slidesPerView: 6,
		},
		1200: {
			slidesPerView: 7,
		}
					
	},
});
const brendsSwiper = new Swiper(".brends__slider", {
	slidesPerView: 3,
	spaceBetween: 30,
	
	navigation: {
		nextEl: ".brends__wrap .swiper-button-next",
		prevEl: ".brends__wrap .swiper-button-prev",
	},
	pagination: {
			el: ".brends__wrap .swiper-pagination",
	},

	breakpoints: {
		320: {
			slidesPerView: 1,
		},
		575: {
			slidesPerView: 3,
		},
		767: {
			slidesPerView: 2,
			spaceBetween: 20,
		},
		1200: {
			slidesPerView: 3,
		}
					
	},
});
const sertificatsSwiper = new Swiper(".sertificats__slider", {
	slidesPerView: 6,
	spaceBetween: 30,
	
	navigation: {
		nextEl: ".sertificats__wrap .swiper-button-next",
		prevEl: ".sertificats__wrap .swiper-button-prev",
	},
	pagination: {
			el: ".sertificats__wrap .swiper-pagination",
	},

	breakpoints: {
		320: {
			slidesPerView: 2,
		},
		575: {
			slidesPerView: 3,
		},
		767: {
			slidesPerView: 5,
			spaceBetween: 20,
		},
		1200: {
			slidesPerView: 6,
		}
					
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





// Фильтр и сортировка каталога в мобильных попапах
{
	const desktop = window.matchMedia('(min-width: 992px)');
	const catalogPanels = [
		['catalogFilterModal', '.catalog__sidebar > .catalog__filter'],
		['catalogSortModal', '.catalog__toolbar > .catalog-toolbar-row'],
	];

	catalogPanels.forEach(([modalId, selector]) => {
		const modal = document.getElementById(modalId);
		const content = document.querySelector(selector);
		if (!modal || !content) return;

		const desktopSlot = content.parentElement;
		const mobileSlot = modal.querySelector('[data-catalog-modal-body]');

		modal.addEventListener('show.bs.modal', (event) => {
			if (desktop.matches) {
				event.preventDefault();
				return;
			}

			mobileSlot.append(content);
		});

		modal.addEventListener('hidden.bs.modal', () => {
			desktopSlot.append(content);
		});

		const closeOnDesktop = () => {
			if (desktop.matches && modal.classList.contains('show')) {
				bootstrap.Modal.getInstance(modal)?.hide();
			}
		};

		desktop.addEventListener('change', closeOnDesktop);
		modal.addEventListener('shown.bs.modal', closeOnDesktop);
	});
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
document.addEventListener('click', (event) => {
	const button = event.target.closest('[data-quantity-step]');
	if (!button) return;

	const input = button.closest('[data-quantity]')?.querySelector('.quantity__input');
	if (!input || input.disabled || input.readOnly) return;

	const previousValue = input.value;

	if (button.dataset.quantityStep === '-1') {
		input.stepDown();
	} else {
		input.stepUp();
	}

	if (input.value !== previousValue) {
		input.dispatchEvent(new Event('input', { bubbles: true }));
		input.dispatchEvent(new Event('change', { bubbles: true }));
	}
});

document.addEventListener("DOMContentLoaded", (event) => {

	document.querySelectorAll('[data-promotions]').forEach((section) => {
		const filters = section.querySelector('[data-promo-filters]');
		const buttons = Array.from(filters.querySelectorAll('[data-promo-filter]'));
		const items = Array.from(section.querySelectorAll('[data-promo-categories]'));
		const empty = section.querySelector('[data-promo-empty]');
		const status = section.querySelector('[data-promo-status]');

		filters.addEventListener('click', (event) => {
			const button = event.target.closest('[data-promo-filter]');
			if (!button || !buttons.includes(button) || button.getAttribute('aria-pressed') === 'true') return;

			const category = button.dataset.promoFilter;
			let visibleCount = 0;

			for (const item of items) {
				const categories = item.dataset.promoCategories.split(/\s+/);
				item.hidden = category !== 'all' && !categories.includes(category);
				if (!item.hidden) visibleCount++;
			}

			for (const filter of buttons) {
				filter.setAttribute('aria-pressed', String(filter === button));
			}

			empty.hidden = visibleCount > 0;
			status.textContent = visibleCount ? 'Показано акций: ' + visibleCount : 'В этой категории пока нет акций.';
		});

		filters.hidden = false;
	});

	function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
	}


// map
	if (document.querySelector("#map")) {
		ymaps.ready(init);

		let myMap;
		let placemark; // текущая выбранная метка
		const pointsList = document.querySelectorAll('.points-item');
		const select = document.querySelector('#mapSelect');
			
		function init() {
			myMap = new ymaps.Map("map", {
				center: [53.2202280712095, 50.19448949999988],
				zoom: 7,
				controls: ['zoomControl']
			});
			myMap.events.add('boundschange', applyGray);
			applyGray();
			
			function applyGray() {
				const ground = myMap.panes.get('ground').getElement();
				if (ground) {
					ground.style.filter = 'grayscale(100%)'; 
					ground.style.webkitFilter = 'grayscale(100%)';
				}
			}

			const selectedCityFromCookie = getCookie('selectedCity');

			if (selectedCityFromCookie) {
					select.value = selectedCityFromCookie;
					select.dispatchEvent(new Event('change'));
					// Если нужно, удаляем куки, чтобы выбор не сохранялся постоянно
					//document.cookie = "selectedCity=; path=/; max-age=0";
			}

			// Обработчик клика по "Выбрать"
			document.querySelectorAll('.points-item label').forEach(label => {
					label.addEventListener('click', () => {
						const infoEl = label.querySelector('.points-item__address');
						const coords = infoEl.dataset.coords.split(',').map(Number);
						const address = infoEl.textContent.trim();

						// Удаляем старую выбранную метку
						if (placemark) myMap.geoObjects.remove(placemark);

						placemark = new ymaps.Placemark(coords, {
							balloonContent: address,
							iconCaption: address
						}, {
							iconLayout: 'default#image',
							iconImageHref: '../i/pin.svg',
							iconImageSize: [33, 44],
							iconImageOffset: [0, 0],
							iconCaptionMaxWidth: '200'
						});

						myMap.geoObjects.add(placemark);
						myMap.setZoom(17);
						myMap.panTo(coords, { duration: 500 });
					});
			});

			// Фильтрация по селекту города
			select.addEventListener('change', () => {
				const selectedCity = select.value;

				// Снимаем все чекнутые радиокнопки
				document.querySelectorAll('.points-item input[type="radio"]:checked').forEach(radio => radio.checked = false);
				
				// Показываем только нужные точки
				pointsList.forEach(item => {
					const city = item.querySelector('.points-item__address').dataset.sity;
					item.style.display = (selectedCity === 'all' || city === selectedCity) ? 'block' : 'none';
				});
				
				// Удаляем старые метки
				myMap.geoObjects.removeAll();
				placemark = null;

				// Берём все точки (если "все") или по городу
				const selector = selectedCity === 'all'
					? '.points-item__address[data-coords]'
					: `.points-item__address[data-sity="${selectedCity}"]`;

				const points = document.querySelectorAll(selector);
				const geoObjects = [];


				points.forEach(infoEl => {
					const coords = infoEl.dataset.coords.split(',').map(Number);
					const address = infoEl.textContent.trim();

					const pointPlacemark = new ymaps.Placemark(coords, {
						balloonContent: address,
						iconCaption: address
					}, {
						iconLayout: 'default#image',
						iconImageHref: '../i/pin.svg',
						iconImageSize: [33, 44],
						iconImageOffset: [0, 0],
						iconCaptionMaxWidth: '200'
					});

					geoObjects.push(pointPlacemark);
					myMap.geoObjects.add(pointPlacemark);
				});
				

				// Устанавливаем видимую область
				if (geoObjects.length) {
					const bounds = ymaps.geoQuery(geoObjects).getBounds();
					if (bounds) {
						myMap.setBounds(bounds, { checkZoomRange: true, zoomMargin: 40 });
					}
				}
			});

			// Тригерим фильтр по умолчанию
			select.dispatchEvent(new Event('change'));

		
		}
	}
});