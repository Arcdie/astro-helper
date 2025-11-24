import * as fs from 'fs';
import * as mammoth from 'mammoth';
import * as path from 'path';

// Путь к исходному DOCX-файлу
const inputFilePath = path.join('./files', 'book.doc');
// Путь к выходному TXT-файлу
const outputFilePath = path.join('./files', 'book.txt');

mammoth
  .extractRawText({ path: inputFilePath })
  .then((result) => {
    const text = result.value; // извлечённый текст
    fs.writeFileSync(outputFilePath, text, 'utf8');
    console.log('Файл успешно конвертирован в TXT!');
  })
  .catch((err) => {
    console.error('Ошибка при конвертации:', err);
  });
