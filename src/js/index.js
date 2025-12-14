// your code

const analyzeButton = document.getElementById('analyzeButton');
const clearButton = document.getElementById('clearButton');
const analyzeTitle = document.getElementById('analyze-title');
const userText = document.getElementById('userText');
const errorSpan = document.getElementById('error');

// Элементы для вывода результатов
const answer1 = document.getElementById('answer1'); // Words count
const answer2 = document.getElementById('answer2'); // Number of characters
const answer3 = document.getElementById('answer3'); // Max length word
const answer4 = document.getElementById('answer4'); // Reverse word
const answer5 = document.getElementById('answer5'); // First character
const answer6 = document.getElementById('answer6'); // Sentences count
const answer7 = document.getElementById('answer7'); // Unique word count
const answer8 = document.getElementById('answer8'); // Words in alphabetical order

/**
 * Возвращает первый символ текста
 * @param {string} text
 * @returns {string}
 */
function getFirstLetter(text) {
  if (!text || text.trim() === '') return 'Текст отсутствует';
  return text.trim()[0];
}

/**
 * Считает количество слов в тексте
 * @param {string} text
 * @returns {number}
 */
function getWordsCount(text) {
  if (!text || text.trim() === '') return 0;
  // Разделяет по пробелам, удаляет пустые строки
  const words = text.trim().split(/\s+/).filter(word => word.length > 0);
  return words.length;
}

/**
 * Считает количество символов без учета пробелов
 * @param {string} text
 * @returns {number}
 */
function getCharactersCount(text) {
  if (!text) return 0;
  // Удаляет все пробелы и считаем длину
  return text.replace(/\s/g, '').length;
}

/**
 * Находит самое длинное слово в тексте
 * @param {string} text
 * @returns {string}
 */
function getMaxLengthWord(text) {
  if (!text || text.trim() === '') return 'Текст отсутствует';
  
  const words = text.trim().split(/\s+/).filter(word => word.length > 0);
  if (words.length === 0) return 'Нет слов';
  
  let maxWord = words[0];
  for (let i = 1; i < words.length; i++) {
    if (words[i].length > maxWord.length) {
      maxWord = words[i];
    }
  }
  return maxWord;
}

/**
 * Реверсирует текст (обратный порядок)
 * @param {string} text
 * @returns {string}
 */
function getReverseText(text) {
  if (!text) return '';
  return text.split('').reverse().join('');
}

/**
 * Считает количество предложений в тексте
 * @param {string} text
 * @returns {number}
 */
function getSentencesCount(text) {
  if (!text || text.trim() === '') return 0;
  // Разделяем по . ! ? и фильтруем пустые строки
  const sentences = text.trim().split(/[.!?]+/).filter(sentence => sentence.trim().length > 0);
  return sentences.length;
}

/**
 * Считает количество уникальных слов
 * @param {string} text
 * @returns {number}
 */
function getUniqueWordsCount(text) {
  if (!text || text.trim() === '') return 0;
  
  const words = text.trim().toLowerCase().split(/\s+/)
    .filter(word => word.length > 0)
    .map(word => word.replace(/[.,!?;:()]/g, ''));
  
  const uniqueWords = new Set(words);
  return uniqueWords.size;
}

/**
 * Возвращает слова в алфавитном порядке
 * @param {string} text
 * @returns {string}
 */
function getWordsAlphabeticalOrder(text) {
  if (!text || text.trim() === '') return 'Текст отсутствует';
  
  const words = text.trim().toLowerCase().split(/\s+/)
    .filter(word => word.length > 0)
    .map(word => word.replace(/[.,!?;:()]/g, ''))
    .sort();
  
  // Удаляет дубликаты
  const uniqueWords = [...new Set(words)];
  return uniqueWords.join(', ');
}

/**
 * Анализ текста
 */
function analyzeText() {
  const text = analyzeTitle.value.trim();
  
  // Валидация
  if (text === '') {
    errorSpan.textContent = 'Пожалуйста, введите текст для анализа';
    errorSpan.style.color = 'red';
    clearResults();
    return;
  }
  
  errorSpan.textContent = '';
  
  // Отображает исходный текст
  userText.textContent = text;
  
  // Выполняет анализ и заполняет таблицу
  answer1.textContent = getWordsCount(text);
  answer2.textContent = getCharactersCount(text);
  answer3.textContent = getMaxLengthWord(text);
  answer4.textContent = getReverseText(text);
  answer5.textContent = getFirstLetter(text);
  answer6.textContent = getSentencesCount(text);
  answer7.textContent = getUniqueWordsCount(text);
  answer8.textContent = getWordsAlphabeticalOrder(text);
}

/**
 * Очищает результаты и поле ввода
 */
function clearResults() {
  analyzeTitle.value = '';
  userText.textContent = '';
  errorSpan.textContent = '';
  
  // Очищает все ячейки таблицы
  const answerElements = [answer1, answer2, answer3, answer4, answer5, answer6, answer7, answer8];
  answerElements.forEach(element => {
    element.textContent = '';
  });
}

// Обработчики событий
analyzeButton.addEventListener('click', function(e) {
  e.preventDefault(); // Предотвращает перезагрузку формы
  analyzeText();
});

clearButton.addEventListener('click', function(e) {
  e.preventDefault(); // Предотвращает перезагрузку формы
  clearResults();
});

