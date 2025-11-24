import * as fs from 'fs';
import { CloudClient } from 'chromadb';
import { OpenAIEmbeddingFunction } from '@chroma-core/openai';

const data = fs.readFileSync('./text.txt', 'utf-8');

const splitTextIntoChunks = (text: string, maxWordsPerChunk = 30) => {
  // Разбиваем на предложения по точкам, вопросительным и восклицательным знакам
  const sentences = text.split('.');
  return sentences;
};

const r = splitTextIntoChunks(data);
fs.writeFileSync('./text-result.txt', JSON.stringify(r, null, 2));

/*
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
    name: 'learning',
    embeddingFunction: embedder,
  });

  // const chunks = splitTextIntoChunks(data);

  // await collection.add({
  //   ids: chunks.map((e, i) => i.toString()),
  //   documents: chunks,
  // });

  // await collection.add({
  //   ids: docs.map((e, i) => i.toString()),
  //   documents: docs,
  // });

  const result = await collection.query({
    queryTexts: ['За что отвечает Марс в натальной карте?'],
    nResults: 3,
  });

  console.log(result);
})();
// */

function splitTextIntoChunksOld(text: string, maxWordsPerChunk = 30): string[] {
  // Разбиваем на предложения по точкам, вопросительным и восклицательным знакам
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  let currentChunk = '';

  for (const sentence of sentences) {
    const currentLength = currentChunk.split(' ').length;
    const sentenceLength = sentence.split(' ').length;

    if (currentLength + sentenceLength <= maxWordsPerChunk) {
      currentChunk = currentChunk ? currentChunk + ' ' + sentence : sentence;
    } else {
      chunks.push(currentChunk);
      currentChunk = sentence;
    }
  }

  if (currentChunk) {
    chunks.push(currentChunk);
  }

  return chunks;
}