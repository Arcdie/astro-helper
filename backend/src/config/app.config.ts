import { registerAs } from '@nestjs/config';

export default registerAs('app', () => {
  return {
    port: 3000,
  };
});
