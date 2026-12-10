
// Scroll
document.addEventListener('DOMContentLoaded', function () {

	const headerLogo = document.querySelector('header .logo_cont .logo');
	const headerScrolled = document.querySelector('#main_header');
	const scrollBtn = document.querySelector('.scrollToTop');

	// Menu: links ativos conforme a rolagem
	const menuLinks = document.querySelectorAll('.header_menu a[href^="#"]');

	function handleScroll() {

		if (window.scrollY >= 100) {

			headerScrolled?.classList.add('scrolled');
			headerLogo?.classList.add('scrolled');
			scrollBtn?.classList.add('visible');

		} else {

			headerScrolled?.classList.remove('scrolled');
			headerLogo?.classList.remove('scrolled');
			scrollBtn?.classList.remove('visible');

		}

	}

// Menu: identificar seção ativa
function handleActiveMenu() {

	const scrollPos = window.scrollY;
	const windowHeight = window.innerHeight;
	const documentHeight = document.documentElement.scrollHeight;

	let activeLink = null;

	// Verifica se chegou ao final da página
	const isPageBottom = scrollPos + windowHeight >= documentHeight - 5;

	if (isPageBottom) {

		activeLink = menuLinks[menuLinks.length - 1];

	} else {

		menuLinks.forEach(link => {

			const targetId = link.getAttribute('href').slice(1);
			const section = document.getElementById(targetId);

			if (!section) return;

			const sectionTop = section.getBoundingClientRect().top + window.scrollY;

			if (scrollPos >= sectionTop) {
				activeLink = link;
			}

		});

	}

	// Atualizar classes
	menuLinks.forEach(link => {
		link.classList.toggle('active', link === activeLink);
	});

}

// Links com rolagem suave
document.addEventListener('click', function(e) {

	const link = e.target.closest('a[href^="#"]');

	if (!link) return;

	const targetId = link.getAttribute('href').slice(1);

	if (!targetId) return;

	const targetElement = document.getElementById(targetId);

	if (targetElement) {

		e.preventDefault();

		targetElement.scrollIntoView({
			behavior: 'smooth'
		});

	}

}, true);

	// Eventos de rolagem
	window.addEventListener('scroll', handleScroll);
	window.addEventListener('scroll', handleActiveMenu);

	handleScroll();
	handleActiveMenu();

	// Botão voltar ao topo
	scrollBtn?.addEventListener('click', () => {

		window.scrollTo({
			top: 0,
			behavior: 'smooth'
		});

	});

});
