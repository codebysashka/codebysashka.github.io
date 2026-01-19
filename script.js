document.addEventListener('DOMContentLoaded', () => {
	const themeBtn = document.getElementById('theme-toggle');
	const body = document.body;
	//смена картинок
	function updateMedia() {
		const isPink = body.classList.contains('pink-theme');
		const profileGif = document.getElementById('profile-gif');
		const banner = document.getElementById('main-banner');
		if (isPink) {
			if (profileGif) profileGif.src = 'assets/cat1.gif';
			if (banner) banner.style.backgroundImage = "url('assets/98c528cc888950ce4b55425ad627885e.gif')";
		} else {
			if (profileGif) profileGif.src = 'assets/1.gif';
			if (banner) banner.style.backgroundImage = "url('assets/4.gif')";
		}
	}
	//проверка картинок
	updateMedia();

	//переключение темы
	themeBtn.addEventListener('click', () => {
		body.classList.toggle('pink-theme');
		//сохранение темы
		const currentTheme = body.classList.contains('pink-theme') ? 'pink' : 'dark';
		localStorage.setItem('theme', currentTheme);
		updateMedia();
	});

	//курсор
	document.addEventListener('mousemove', (e) => {
		if (Math.random() < 0.7) {
			const isPink = body.classList.contains('pink-theme');
			const sparkle = document.createElement('div');
			sparkle.classList.add('sparkle');
			//символы
			const chars = isPink ? ['❀', '୨୧', '✿', '❥'] : ['✦', '✧', '❄', '☾'];
			sparkle.innerHTML = chars[Math.floor(Math.random() * chars.length)];
			//цвета
			const colors = isPink ? ['#ffcce6', '#ff99cc', '#ffffff'] : ['#ffffff', '#add8e6', '#d1d9e6'];
			const randomColor = colors[Math.floor(Math.random() * colors.length)];

			sparkle.style.cssText = `
				color: ${randomColor};
				font-size: ${Math.random() * 15 + 12}px;
				left: ${e.pageX}px;
				top: ${e.pageY}px;
				position: absolute;
				text-shadow: 0 0 10px ${randomColor};
			`;

			document.body.appendChild(sparkle);

			const animation = sparkle.animate([
				{ transform: 'translateY(0) rotate(0deg)', opacity: 1 },
				{ transform: `translateY(${isPink ? 40 : 100}px) rotate(180deg)`, opacity: 0 }
			], { duration: 1200 });

			animation.onfinish = () => sparkle.remove();
		}
	});
});