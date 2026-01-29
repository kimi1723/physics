// Stała grawitacyjna na powierzchni Ziemi
const g = 9.81; // m/s²

// Selektory elementów DOM do manipulacji
const inputForm = document.getElementById('input-form');
const errorMessage = document.getElementById('error-message');

// Główna funkcja obliczająca parametry spadku swobodnego
const calculateFall = e => {
	// Zapobiegamy przeładowaniu strony po przesłaniu formularza
	e.preventDefault();

	const heightInput = document.getElementById('height');

	// Ukrywamy poprzedni komunikat błędu
	hideError();

	// Pobieramy wysokość początkową z pola input
	const h0 = parseFloat(heightInput.value);

	// Sprawdzamy poprawność wprowadzonej wysokości
	if (!isValidHeight(h0)) return;

	// Obliczamy całkowity czas spadania na podstawie wzoru t = √(2h₀/g)
	const totalTime = Math.sqrt((2 * h0) / g);

	// Obliczamy prędkość końcową na podstawie wzoru v = gt
	const finalVelocity = g * totalTime;

	// Wyświetlamy podsumowanie wyników
	displaySummary(h0, totalTime, finalVelocity);

	// Generujemy tabelę z danymi co 0.1 sekundy
	generateTable(h0, totalTime);

	// Pokazujemy sekcję wyników
	showResults();
};

// Funkcja walidująca wprowadzoną wysokość
const isValidHeight = h0 => {
	// Sprawdzamy czy wartość jest liczbą i większa od zera
	if (isNaN(h0) || h0 <= 0) {
		showError('Wysokość musi być liczbą większą niż 0!');
		return false;
	}

	return true;
};

// Funkcja wyświetlająca komunikat błędu
const showError = message => {
	errorMessage.textContent = message;
	errorMessage.classList.remove('hidden');
};

// Funkcja ukrywająca komunikat błędu
const hideError = () => errorMessage.classList.add('hidden');

// Funkcja wyświetlająca podsumowanie kluczowych parametrów
const displaySummary = (h0, totalTime, finalVelocity) => {
	const summaryData = document.getElementById('summary-data');

	// Generujemy HTML z podsumowaniem wyników
	summaryData.innerHTML = `
        <div class="summary__item">
            <dt class="summary__item-title">Wysokość początkowa</dt>
            <dd>${h0.toFixed(2)} m</dd>
        </div>
        <div class="summary__item">
            <dt class="summary__item-title">Czas spadania</dt>
       		<dd>${totalTime.toFixed(2)} s</dd>
        </div>
        <div class="summary__item">
            <dt class="summary__item-title">Prędkość końcowa</dt>
            <dd>${finalVelocity.toFixed(2)} m/s</dd>
        </div>
    `;
};

// Funkcja generująca tabelę ze szczegółowymi danymi symulacji
const generateTable = (h0, totalTime) => {
	const tableBody = document.getElementById('table-body');

	// Czyścimy poprzednią zawartość tabeli
	tableBody.innerHTML = '';

	// Ustawiamy krok czasowy na 0.1 sekundy
	const timeStep = 0.1;

	// Obliczamy maksymalną liczbę kroków czasowych
	const maxSteps = Math.ceil(totalTime / timeStep) + 1;

	// Iterujemy przez kolejne momenty czasowe
	for (let i = 0; i <= maxSteps; i++) {
		const t = i * timeStep;

		// Obliczamy wysokość w danym momencie na podstawie wzoru h(t) = h₀ - ½gt²
		const height = calculateHeight(h0, t);

		// Obliczamy prędkość w danym momencie na podstawie wzoru v(t) = gt
		const velocity = calculateVelocity(t);

		// Jeśli ciało dotarło do ziemi, kończymy symulację
		if (height < 0) {
			// Obliczamy dokładny moment uderzenia w ziemię
			const exactTime = Math.sqrt((2 * h0) / g);
			const row = createTableRow(exactTime, 0, g * exactTime);
			tableBody.appendChild(row);
			break;
		}

		// Dodajemy wiersz z danymi do tabeli
		const row = createTableRow(t, height, velocity);
		tableBody.appendChild(row);
	}
};

// Funkcja obliczająca wysokość w danym czasie na podstawie wzoru h(t) = h₀ - ½gt²
const calculateHeight = (h0, t) => h0 - 0.5 * g * t * t;

// Funkcja obliczająca prędkość w danym czasie na podstawie wzoru v(t) = gt
const calculateVelocity = t => g * t;

// Funkcja tworząca wiersz tabeli z danymi
const createTableRow = (time, height, velocity) => {
	const row = document.createElement('tr');
	row.className = 'data-table__row';

	// Wypełniamy wiersz danymi z zaokrągleniem do 2 miejsc po przecinku
	row.innerHTML = `
        <td class="data-table__cell">${time.toFixed(2)}</td>
        <td class="data-table__cell">${height.toFixed(2)}</td>
        <td class="data-table__cell">${velocity.toFixed(2)}</td>
    `;
	return row;
};

// Funkcja pokazująca sekcję wyników
const showResults = () => {
	const resultsSection = document.getElementById('results-section');
	resultsSection.classList.remove('hidden');
};

// Obsługa przesłania formularza
inputForm.addEventListener('submit', calculateFall);
