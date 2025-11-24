import OpenAI from 'openai';
import * as readline from 'readline';
import { CloudClient } from 'chromadb';
import { OpenAIEmbeddingFunction } from '@chroma-core/openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const isDefined = <T>(argument: T | null | undefined): argument is T =>
  argument !== null && argument !== undefined;

async function generateAnswerFromChunks(question: string, chunks: string[]) {
  const prompt = `Ты консультант по астрологии Джйотиш. У тебя есть следующие выдержки из книги: ${chunks.join(
    '\n\n',
  )}. Вопрос: ${question} Составь связный, краткий и понятный ответ, используя информацию из этих выдержек. Не придумывай от себя, только из выдержек, формулируй красиво.`;

  // console.log(
  //   `Ты консультант по астрологии Джйотиш. У тебя есть следующие выдержки из книги: ${chunks.join(
  //     '\n\n',
  //   )}. Вопрос: ${question} Составь связный, краткий и понятный ответ, используя информацию из этих выдержек. Не придумывай от себя, только из выдержек, формулируй красиво.`,
  // );

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.2,
  });

  const answer = response.choices[0].message?.content?.trim();
  return answer;
}

(async () => {
  const client = new CloudClient({
    apiKey: process.env.CHROMADB_API_KEY,
    tenant: '42c9c419-f221-4a62-8452-5ce494196596',
    database: 'learning',
  });

  // Векторизатор (можешь заменить на свой позже)
  const embedder = new OpenAIEmbeddingFunction({
    modelName: 'text-embedding-3-small',
    apiKey: process.env.OPENAI_API_KEY,
  });

  // Создаем коллекцию
  const collection = await client.getOrCreateCollection({
    name: 'book',
    embeddingFunction: embedder,
  });

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const askQuestion = async () => {
    rl.question('Введите вопрос: ', async (question) => {
      if (question.toLowerCase().includes('кто замечательный программист')) {
        console.log('Валентин конечно же');
        return askQuestion();
      }

      if (question.toLowerCase().includes('кто замечательный астролог')) {
        console.log('Наталия конечно же');
        return askQuestion();
      }

      const result = await collection.query({
        queryTexts: [question],
        nResults: 20,
      });

      const chunks = result.documents.filter(isDefined) as unknown as string[];
      const answer = await generateAnswerFromChunks(question, chunks);

      console.log('');
      console.log('=== Ответ GPT ===');
      console.log(answer);

      console.log('');
      console.log('=== Книга ===');
      console.log(result.documents);

      return askQuestion();
    });
  };

  await askQuestion();
})();
