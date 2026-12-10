const diceContainer = document.querySelector('.dice-container');
const rollButton = document.querySelector('.roll');
const diceCountSelect = document.getElementById('diceCount');
const languageSelect = document.getElementById('languageSelect');
const motionToggle = document.getElementById('motionToggle');
const motionStatus = document.getElementById('motionStatus');
const motionLabel = motionToggle.querySelector('[data-motion-label]');

const translations = {
	ru: { pageTitle: 'Dice Roller — виртуальные игральные кости', description: 'Бросайте виртуальные игральные кости в браузере без установки приложения.', title: 'Dice Roller', language: 'Язык', controls: 'Управление броском', diceCount: 'Количество кубиков', roll: 'Бросить кости', result: 'Результат броска', footer: 'Виртуальные кости работают локально в браузере.', light: 'Включить светлую тему', dark: 'Включить тёмную тему', dice: 'кубика', diceMany: 'кубиков', shakeEnable: 'Включить встряхивание', shakeDisable: 'Отключить встряхивание', shakeHint: 'Включите функцию и дважды встряхните телефон', shakeActive: 'Готово: дважды встряхните телефон', shakeProgress: 'Ещё одно движение', shakeDetected: 'Встряхивание распознано — бросаю кости', shakeUnsupported: 'На этом устройстве датчик движения недоступен', shakeDenied: 'Доступ к датчику движения не разрешён', shakeSecure: 'Датчик движения работает только через HTTPS', shakeError: 'Не удалось включить датчик движения' },
	en: { pageTitle: 'Dice Roller — virtual dice', description: 'Roll virtual dice directly in your browser without installing an application.', title: 'Dice Roller', language: 'Language', controls: 'Roll controls', diceCount: 'Number of dice', roll: 'Roll dice', result: 'Roll result', footer: 'The virtual dice run locally in your browser.', light: 'Use light theme', dark: 'Use dark theme', dice: 'dice', diceMany: 'dice', shakeEnable: 'Enable shake to roll', shakeDisable: 'Disable shake to roll', shakeHint: 'Enable the feature, then shake your phone twice', shakeActive: 'Ready: shake your phone twice', shakeProgress: 'One more movement', shakeDetected: 'Shake detected — rolling the dice', shakeUnsupported: 'Motion sensing is unavailable on this device', shakeDenied: 'Motion sensor access was not granted', shakeSecure: 'Motion sensing requires HTTPS', shakeError: 'Could not enable motion sensing' },
	es: { pageTitle: 'Dice Roller — dados virtuales', description: 'Lanza dados virtuales directamente en el navegador sin instalar una aplicación.', title: 'Dice Roller', language: 'Idioma', controls: 'Controles de lanzamiento', diceCount: 'Número de dados', roll: 'Lanzar dados', result: 'Resultado', footer: 'Los dados virtuales funcionan localmente en el navegador.', light: 'Usar tema claro', dark: 'Usar tema oscuro', dice: 'dados', diceMany: 'dados', shakeEnable: 'Activar lanzamiento al agitar', shakeDisable: 'Desactivar lanzamiento al agitar', shakeHint: 'Activa la función y agita el teléfono dos veces', shakeActive: 'Listo: agita el teléfono dos veces', shakeProgress: 'Un movimiento más', shakeDetected: 'Agitación detectada — lanzando los dados', shakeUnsupported: 'El sensor de movimiento no está disponible', shakeDenied: 'No se concedió acceso al sensor de movimiento', shakeSecure: 'El sensor de movimiento requiere HTTPS', shakeError: 'No se pudo activar el sensor de movimiento' },
};
let language = 'ru';
let motionState = 'idle';
const t = key => translations[language][key] || key;

function applyLanguage(next) {
	language = translations[next] ? next : 'en';
	localStorage.setItem('diceLanguage', language);
	document.documentElement.lang = language;
	document.title = t('pageTitle');
	document.querySelector('meta[name="description"]')?.setAttribute('content', t('description'));
	document.querySelectorAll('[data-i18n]').forEach(element => { element.textContent = t(element.dataset.i18n); });
	document.querySelectorAll('[data-i18n-aria]').forEach(element => { element.setAttribute('aria-label', t(element.dataset.i18nAria)); });
	languageSelect.setAttribute('aria-label', t('language'));
	diceCountSelect.querySelectorAll('option').forEach(option => { const count = Number(option.dataset.count); option.textContent = `${count} ${count < 5 ? t('dice') : t('diceMany')}`; });
	languageSelect.value = language;
	updateLanguageMenu();
	updateMotionUI();
}

function updateLanguageMenu() {
	const button = document.getElementById('language-menu-button');
	const selected = document.querySelector(`.language-menu__option[data-language="${language}"]`);
	if (!button || !selected) return;
	const name = selected.querySelector('span:nth-child(2)').textContent;
	button.querySelector('.language-menu__flag').textContent = selected.dataset.flag;
	button.querySelector('.language-menu__label').textContent = name;
	button.querySelector('.language-menu__sr')?.replaceChildren(`${t('language')}: `);
	document.querySelectorAll('.language-menu__option').forEach(option => option.setAttribute('aria-checked', String(option === selected)));
}

function setupLanguageMenu() {
	const root = document.querySelector('.language-menu');
	const button = document.getElementById('language-menu-button');
	const panel = document.getElementById('language-menu-list');
	const options = [...document.querySelectorAll('.language-menu__option')];
	const close = focus => { button.setAttribute('aria-expanded', 'false'); panel.hidden = true; if (focus) button.focus(); };
	const open = last => { button.setAttribute('aria-expanded', 'true'); panel.hidden = false; (last ? options.at(-1) : options.find(option => option.getAttribute('aria-checked') === 'true') || options[0]).focus(); };
	button.addEventListener('click', () => button.getAttribute('aria-expanded') === 'true' ? close() : open());
	button.addEventListener('keydown', event => { if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) { event.preventDefault(); open(event.key === 'ArrowUp'); } });
	options.forEach(option => option.addEventListener('click', () => { languageSelect.value = option.dataset.language; languageSelect.dispatchEvent(new Event('change')); close(true); }));
	panel.addEventListener('keydown', event => {
		const index = options.indexOf(document.activeElement);
		if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
			event.preventDefault();
			const next = event.key === 'Home' ? 0 : event.key === 'End' ? options.length - 1 : event.key === 'ArrowDown' ? (index + 1) % options.length : (index - 1 + options.length) % options.length;
			options[next].focus();
		}
		if (event.key === 'Escape') { event.preventDefault(); close(true); }
	});
	document.addEventListener('pointerdown', event => { if (!root.contains(event.target)) close(); });
}

//   //////////////////////////////////////

rollButton.addEventListener('click', rollDice);

const SHAKE_THRESHOLD = 16;
const SHAKE_SEQUENCE_MS = 750;
const SHAKE_IMPULSE_GAP_MS = 180;
const SHAKE_COOLDOWN_MS = 1200;
let motionEnabled = false;
let shakeImpulses = 0;
let lastImpulseAt = 0;
let lastShakeRollAt = 0;
let previousAcceleration = null;
let motionHintTimer;

function showMotionHint() {
	clearTimeout(motionHintTimer);
	motionStatus.classList.add('is-visible');
	motionHintTimer = setTimeout(() => motionStatus.classList.remove('is-visible'), 3200);
}

function updateMotionUI(nextState = motionState, revealHint = false) {
	motionState = nextState;
	motionToggle.classList.toggle('is-active', motionEnabled);
	motionToggle.setAttribute('aria-pressed', String(motionEnabled));
	motionLabel.textContent = t(motionEnabled ? 'shakeDisable' : 'shakeEnable');
	motionToggle.setAttribute('aria-label', motionLabel.textContent);
	motionStatus.dataset.state = motionState;
	const statusKey = {
		idle: 'shakeHint',
		active: 'shakeActive',
		progress: 'shakeProgress',
		detected: 'shakeDetected',
		unsupported: 'shakeUnsupported',
		denied: 'shakeDenied',
		secure: 'shakeSecure',
		error: 'shakeError',
	}[motionState] || 'shakeHint';
	motionStatus.textContent = t(statusKey);
	if (revealHint) showMotionHint();
}

function motionMagnitude(event) {
	if (event.acceleration) {
		const { x = 0, y = 0, z = 0 } = event.acceleration;
		return Math.hypot(x || 0, y || 0, z || 0);
	}

	const acceleration = event.accelerationIncludingGravity;
	if (!acceleration) return 0;
	const current = {
		x: acceleration.x || 0,
		y: acceleration.y || 0,
		z: acceleration.z || 0,
	};
	if (!previousAcceleration) {
		previousAcceleration = current;
		return 0;
	}
	const magnitude = Math.hypot(
		current.x - previousAcceleration.x,
		current.y - previousAcceleration.y,
		current.z - previousAcceleration.z,
	);
	previousAcceleration = current;
	return magnitude;
}

function handleDeviceMotion(event) {
	if (!motionEnabled || motionMagnitude(event) < SHAKE_THRESHOLD) return;
	const now = performance.now();
	if (now - lastImpulseAt < SHAKE_IMPULSE_GAP_MS) return;
	if (now - lastImpulseAt > SHAKE_SEQUENCE_MS) shakeImpulses = 0;
	lastImpulseAt = now;
	shakeImpulses += 1;

	if (shakeImpulses < 2) {
		updateMotionUI('progress', true);
		return;
	}

	shakeImpulses = 0;
	if (now - lastShakeRollAt < SHAKE_COOLDOWN_MS) return;
	lastShakeRollAt = now;
	updateMotionUI('detected', true);
	rollDice();
	if (typeof navigator.vibrate === 'function') navigator.vibrate(35);
	setTimeout(() => {
		if (motionEnabled) updateMotionUI('active');
	}, 1200);
}

function disableMotion() {
	window.removeEventListener('devicemotion', handleDeviceMotion);
	motionEnabled = false;
	shakeImpulses = 0;
	previousAcceleration = null;
	updateMotionUI('idle', true);
}

async function enableMotion() {
	if (!window.isSecureContext) {
		updateMotionUI('secure', true);
		return;
	}
	if (typeof window.DeviceMotionEvent === 'undefined') {
		updateMotionUI('unsupported', true);
		return;
	}

	try {
		if (typeof window.DeviceMotionEvent.requestPermission === 'function') {
			const permission = await window.DeviceMotionEvent.requestPermission();
			if (permission !== 'granted') {
				updateMotionUI('denied', true);
				return;
			}
		}
		window.addEventListener('devicemotion', handleDeviceMotion, { passive: true });
		motionEnabled = true;
		updateMotionUI('active', true);
	} catch (error) {
		console.warn('Motion sensor initialization failed.', error);
		updateMotionUI('error', true);
	}
}

motionToggle.addEventListener('click', () => {
	if (motionEnabled) disableMotion();
	else enableMotion();
});
/* theme */
// Добавляем в начало файла
const themeToggle = document.getElementById('themeToggle');

// Функция переключения темы
function toggleTheme() {
	document.body.classList.toggle('light-theme');
	const isLight = document.body.classList.contains('light-theme');
	themeToggle.innerHTML = themeIcon(isLight);
	themeToggle.setAttribute('aria-label', t(isLight ? 'dark' : 'light'));
	document.documentElement.dataset.theme = isLight ? 'light' : 'dark';
	document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isLight ? '#f0f0f0' : '#080b12');
	localStorage.setItem('theme', isLight ? 'light' : 'dark');
}

// Инициализация темы при загрузке
function initTheme() {
	const savedTheme = localStorage.getItem('theme') || 'dark';
	if (savedTheme === 'light') {
		document.body.classList.add('light-theme');
		themeToggle.innerHTML = themeIcon(true);
		document.documentElement.dataset.theme = 'light';
	} else {
		themeToggle.innerHTML = themeIcon(false);
		document.documentElement.dataset.theme = 'dark';
	}
	themeToggle.setAttribute('aria-label', t(savedTheme === 'light' ? 'dark' : 'light'));
}

function themeIcon(isLight) {
	return isLight
		? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v2.25M12 19.75V22M4.93 4.93l1.59 1.59M17.48 17.48l1.59 1.59M2 12h2.25M19.75 12H22M4.93 19.07l1.59-1.59M17.48 6.52l1.59-1.59"/></svg>'
		: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 15.2A8.5 8.5 0 0 1 8.8 3.6 8.5 8.5 0 1 0 20.4 15.2Z"/></svg>';
}

// Добавляем обработчик клика на кнопку темы
themeToggle.addEventListener('click', toggleTheme);

// //////////////////////////////////
// SVG шаблон для кубика
const diceSVG = (dots) => `
            <svg viewBox="0 0 100 100">
                ${dots
									.map((pos) => `<circle class="dot" cx="${pos[0]}" cy="${pos[1]}" r="8"/>`)
									.join('')}
            </svg>
        `;

// Конфигурация точек для каждой грани
const diceFaces = {
	1: [[50, 50]],
	2: [
		[30, 30],
		[70, 70],
	],
	3: [
		[30, 30],
		[50, 50],
		[70, 70],
	],
	4: [
		[30, 30],
		[70, 30],
		[30, 70],
		[70, 70],
	],
	5: [
		[30, 30],
		[70, 30],
		[30, 70],
		[70, 70],
		[50, 50],
	],
	6: [
		[30, 30],
		[70, 30],
		[30, 50],
		[70, 50],
		[30, 70],
		[70, 70],
	],
};

function createDiceElement() {
	const div = document.createElement('div');
	div.className = 'dice';
	return div;
}

function updateDice(diceElement, number) {
	diceElement.classList.add('rolling');
	setTimeout(() => {
		diceElement.innerHTML = diceSVG(diceFaces[number]);
		diceElement.classList.remove('rolling');
	}, 800);
}

function rollDice() {
	const count = parseInt(diceCountSelect.value);
	const diceElements = Array.from({ length: count }, createDiceElement);

	diceContainer.innerHTML = '';
	diceElements.forEach((dice) => diceContainer.appendChild(dice));

	diceElements.forEach((dice) => {
		const randomNumber = 1 + Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] % 6);
		updateDice(dice, randomNumber);
	});
}

// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', function() {
	const query = new URLSearchParams(window.location.search).get('lang');
	const saved = localStorage.getItem('diceLanguage');
	const browser = navigator.language.toLowerCase();
	applyLanguage(translations[query] ? query : translations[saved] ? saved : browser.startsWith('ru') ? 'ru' : browser.startsWith('es') ? 'es' : 'en');
	languageSelect.addEventListener('change', () => { applyLanguage(languageSelect.value); initTheme(); });
	setupLanguageMenu();
	initTheme();
	rollDice();
});
