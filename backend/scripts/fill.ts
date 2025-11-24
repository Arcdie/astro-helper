import * as fs from 'fs';
import { CloudClient } from 'chromadb';
import { OpenAIEmbeddingFunction } from '@chroma-core/openai';

const data = fs.readFileSync('./files/book.txt', 'utf-8');

const splitTextIntoChunks = (text: string) => {
  // Разбиваем на предложения по точкам, вопросительным и восклицательным знакам
  const sentences = text
    .split('.')
    .map((e) => e.replaceAll('\n', '').trim())
    .map((e) => {
      const numberWords = e.split(' ').length;

      if (numberWords === 1 || numberWords > 40) {
        return false;
      }

      return e;
    })
    .filter(Boolean) as string[];

  return sentences;
};

const getQueue = <T>(arr: T[], limiter: number) => {
  const queues = [];
  const lArr = arr.length;

  let targetIndex = 0;
  const numberIterations = Math.ceil(lArr / limiter);

  for (let i = 0; i < numberIterations; i += 1) {
    const newQueue = [];

    let conditionValue = limiter;

    if (i === numberIterations - 1) {
      conditionValue = lArr - targetIndex;
    }

    for (let j = 0; j < conditionValue; j += 1) {
      newQueue.push(arr[targetIndex]);
      targetIndex += 1;
    }

    queues.push(newQueue);
  }

  return queues;
};

// fs.writeFileSync(
//   './text-result.txt',
//   JSON.stringify(splitTextIntoChunks(data), null, 2),
// );

(async () => {
  const client = new CloudClient({
    apiKey: 'ck-9ig3uxNETVHoa7z5HLWs3nrWjDSKcppANAMv4CdLTfWG',
    tenant: '42c9c419-f221-4a62-8452-5ce494196596',
    database: 'learning',
  });

  // Векторизатор (можешь заменить на свой позже)
  const embedder = new OpenAIEmbeddingFunction({
    modelName: 'text-embedding-3-small',
    apiKey:
      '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',
  });

  // Создаем коллекцию
  const collection = await client.getOrCreateCollection({
    name: 'book',
    embeddingFunction: embedder,
  });

  const chunks = splitTextIntoChunks(data);
  // fs.writeFileSync('./text-result.txt', JSON.stringify(chunks, null, 2));

  const queue = getQueue(chunks, 300);

  let startIndex = 1;

  for await (const bunch of queue) {
    console.log(startIndex);

    await collection.add({
      ids: bunch.map((e, i) => (i * startIndex).toString()),
      documents: bunch,
    });

    startIndex += 1;
  }

  console.log('Finished');
})();
// */
