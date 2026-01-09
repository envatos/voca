/**
 * Admin.js
 * Logic for the admin dashboard.
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('vocabForm');
    const datePicker = document.getElementById('datePicker');
    const wordInputsContainer = document.getElementById('wordInputs');
    const toggleThemeBtn = document.getElementById('toggleTheme');

    // Set Default Date to Today
    const today = new Date().toISOString().split('T')[0];
    datePicker.value = today;

    // Dark Mode Toggle
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) document.body.classList.add('dark-mode');
    toggleThemeBtn.innerText = isDarkMode ? 'Light Mode' : 'Dark Mode';

    toggleThemeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDark);
        toggleThemeBtn.innerText = isDark ? 'Light Mode' : 'Dark Mode';
    });

    // Generate 5 Word Input Sections
    function generateInputs() {
        wordInputsContainer.innerHTML = '';
        for (let i = 1; i <= 5; i++) {
            const div = document.createElement('div');
            div.className = 'admin-form-group';
            div.innerHTML = `
        <div class="form-header">Word #${i}</div>
        <div class="input-row">
          <input type="text" name="word_${i}" placeholder="English Word" required>
          <input type="text" name="example_${i}" placeholder="Example Sentence (Optional)">
        </div>
        <div class="input-row">
          <input type="text" name="meaning1_${i}" placeholder="Bangla Meaning 1 (Required)" required>
          <input type="text" name="meaning2_${i}" placeholder="Bangla Meaning 2">
        </div>
        <div class="input-row">
          <input type="text" name="syn1_${i}" placeholder="Synonym 1 (Required)" required>
          <input type="text" name="syn2_${i}" placeholder="Synonym 2">
        </div>
        <div class="input-row">
          <input type="text" name="ant1_${i}" placeholder="Antonym 1 (Required)" required>
          <input type="text" name="ant2_${i}" placeholder="Antonym 2">
        </div>
        <div class="input-row">
          <input type="text" name="context_${i}" placeholder="Context / Example Sentence">
          <input type="text" name="context_meaning_${i}" placeholder="Context Meaning (Bangla)">
        </div>
      `;
            wordInputsContainer.appendChild(div);
        }
    }

    // Load existing data if any for the selected date
    function loadDataForDate() {
        const date = datePicker.value;
        const existingData = window.Store.getWordsByDate(date);

        // Regenerate inputs clean first
        generateInputs();

        if (existingData && existingData.length === 5) {
            existingData.forEach((item, index) => {
                const i = index + 1;
                document.querySelector(`[name="word_${i}"]`).value = item.word;
               
                document.querySelector(`[name="meaning1_${i}"]`).value = item.meanings[0] || '';
                document.querySelector(`[name="meaning2_${i}"]`).value = item.meanings[1] || '';
                document.querySelector(`[name="syn1_${i}"]`).value = item.synonyms[0] || '';
                document.querySelector(`[name="syn2_${i}"]`).value = item.synonyms[1] || '';
                document.querySelector(`[name="ant1_${i}"]`).value = item.antonyms[0] || '';
                document.querySelector(`[name="ant2_${i}"]`).value = item.antonyms[1] || '';
                document.querySelector(`[name="context_${i}"]`).value = item.context || '';
                document.querySelector(`[name="context_meaning_${i}"]`).value = item.contextMeaning || '';
            });
        }
    }

    // Event Listeners
    datePicker.addEventListener('change', loadDataForDate);

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const wordsData = [];

        for (let i = 1; i <= 5; i++) {
            const word = document.querySelector(`[name="word_${i}"]`).value.trim();
            const meaning1 = document.querySelector(`[name="meaning1_${i}"]`).value.trim();
            const meaning2 = document.querySelector(`[name="meaning2_${i}"]`).value.trim();
            const syn1 = document.querySelector(`[name="syn1_${i}"]`).value.trim();
            const syn2 = document.querySelector(`[name="syn2_${i}"]`).value.trim();
            const ant1 = document.querySelector(`[name="ant1_${i}"]`).value.trim();
            const ant2 = document.querySelector(`[name="ant2_${i}"]`).value.trim();
            const example = document.querySelector(`[name="example_${i}"]`).value.trim();
            const context = document.querySelector(`[name="context_${i}"]`).value.trim();
            const contextMeaning = document.querySelector(`[name="context_meaning_${i}"]`).value.trim();

            // Basic validation handled by 'required' attribute in HTML, but good to check word existence
            if (!word) {
                alert(`Word #${i} is missing!`);
                return;
            }

            wordsData.push({
                word,
                meanings: [meaning1, meaning2].filter(Boolean),
                synonyms: [syn1, syn2].filter(Boolean),
                antonyms: [ant1, ant2].filter(Boolean),
                example,
                context,
                contextMeaning
            });
        }

        try {
            window.Store.saveWords(datePicker.value, wordsData);
            alert('Words saved successfully!');
        } catch (err) {
            alert('Error saving words: ' + err.message);
        }
    });

    // Initial load
    loadDataForDate();
});
