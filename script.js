(function () {
	'use strict';

	var header = document.querySelector('.site-header');
	var toggle = document.querySelector('.menu-toggle');
	var nav = document.querySelector('.site-nav');
	var year = document.querySelector('#year');
	var filters = document.querySelectorAll('[data-filter]');
	var projects = document.querySelectorAll('[data-category]');

	function updateHeader() {
		if (header) {
			header.classList.toggle('is-scrolled', window.scrollY > 12);
		}
	}
	
	function closeMenu() {
		if (!toggle || !nav) {
			return;
		}

		toggle.classList.remove('is-active');
		nav.classList.remove('is-open');
		toggle.setAttribute('aria-expanded', 'false');
		document.body.classList.remove('menu-open');
	}

	if (toggle && nav) {
		toggle.addEventListener('click', function () {
			var open = !nav.classList.contains('is-open');

			toggle.classList.toggle('is-active', open);
			nav.classList.toggle('is-open', open);
			toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
			document.body.classList.toggle('menu-open', open);
		});

		nav.querySelectorAll('a').forEach(function (link) {
			link.addEventListener('click', closeMenu);
		});
	}
	if (year) {
		year.textContent = new Date().getFullYear();
	}

	filters.forEach(function (filter) {
		filter.addEventListener('click', function () {
			var category = filter.getAttribute('data-filter');

			filters.forEach(function (item) {
				item.classList.toggle('active', item === filter);
			});

			projects.forEach(function (project) {
				project.hidden = category !== 'all' && project.getAttribute('data-category') !== category;
			});
		});
	});

	window.addEventListener('scroll', updateHeader, { passive: true });
	window.addEventListener('resize', function () {
		if (window.innerWidth > 960) {
			closeMenu();
		}
	});

	updateHeader();
}());
