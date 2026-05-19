document.addEventListener('DOMContentLoaded', () => {
	const form = document.querySelector('form');
	const input = document.getElementById('task-input');
	const list = document.getElementById('task-list');

	if (!form || !input || !list) return;

	form.addEventListener('submit', (e) => {
		e.preventDefault();

		const text = input.value.trim();
		if (!text) return; // leere Eingaben ignorieren

		const li = document.createElement('li');

		const toggle = document.createElement('input');
		toggle.type = 'checkbox';
		toggle.setAttribute('aria-label', 'Markiere Aufgabe als erledigt');

		const span = document.createElement('span');
		span.textContent = text;
		span.style.margin = '0 8px';

		// Erledigt-Toggle: durchgestrichener Text
		toggle.addEventListener('change', () => {
			if (toggle.checked) {
				span.style.textDecoration = 'line-through';
				span.style.opacity = '0.7';
			} else {
				span.style.textDecoration = 'none';
				span.style.opacity = '1';
			}
		});

		const del = document.createElement('button');
		del.type = 'button';
		del.textContent = 'Löschen';
		del.setAttribute('aria-label', 'Aufgabe löschen');
		del.addEventListener('click', () => {
			li.remove();
		});

		li.appendChild(toggle);
		li.appendChild(span);
		li.appendChild(del);

		list.appendChild(li);

		input.value = '';
		input.focus();
	});
});

