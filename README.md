# Śniadecki Intelligence — Strona platformy AI

Strona prezentacyjna platformy AI dla rynku gruntów i pośrednictwa deweloperskiego.  
Spójna ze stylistyką [sniadecki-development.pl](https://sniadecki-development.pl).

## Struktura

```
sniadecki-ai/
├── index.html   # Główna strona
├── style.css    # Style (design system Śniadecki)
├── main.js      # Interaktywność (nav, scroll reveal, formularz)
└── README.md
```

## Technologie

- Czysty HTML5 / CSS3 / JavaScript (vanilla, bez frameworków)
- Czcionki: Cormorant Garamond (display) + Inter (body) — Google Fonts
- Bez zależności npm, bez bundlera — gotowe do wrzucenia na GitHub Pages

## Uruchomienie lokalne

```bash
# Dowolny prosty serwer HTTP, np.:
npx serve .
# lub
python3 -m http.server 8080
```

Otwórz `http://localhost:8080`.

## Wdrożenie na GitHub Pages

1. Wrzuć repozytorium na GitHub
2. Settings → Pages → Source: `main` branch, folder `/` (root)
3. Strona dostępna pod `https://<użytkownik>.github.io/<repo>/`

## Dostosowanie

### Dane kontaktowe
W `index.html` znajdź sekcję `#kontakt` i zaktualizuj:
- Adres e-mail w `href="mailto:..."`
- Adres biura w `<address>`

### Formularz kontaktowy
Plik `main.js` zawiera placeholder dla wysyłki formularza (linia z `setTimeout`).  
Zastąp go wywołaniem `fetch` do własnego endpointu (np. Formspree, EmailJS, własne API):

```js
// Zastąp setTimeout blokiem fetch:
fetch('https://formspree.io/f/TWÓJ_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, email, message })
})
.then(res => res.ok ? showFormMessage(form, 'Dziękujemy!', 'success') : Promise.reject())
.catch(() => showFormMessage(form, 'Błąd wysyłki. Spróbuj ponownie.', 'error'));
```

### Kolory i typografia
Wszystkie tokeny designu w `style.css` w sekcji `:root`:
```css
--c-gold: #c9a96e;   /* akcent złoty */
--c-bg: #0e0e0c;     /* tło główne */
--c-white: #f4f2ed;  /* tekst */
```

## Sekcje strony

| Sekcja | ID | Opis |
|---|---|---|
| Hero | — | Nagłówek z kluczowymi statystykami |
| Wprowadzenie | — | Trzy filary modelu |
| Sourcing gruntów | `#sourcing` | 4 karty funkcji AI |
| Gotowe oferty | `#oferty` | Formaty wyjścia + data room |
| Ekosystem | `#ekosystem` | Partnerzy + content hub |
| Plan wdrożenia | — | Roadmap 3-etapowy |
| Kontakt | `#kontakt` | Formularz + dane |
