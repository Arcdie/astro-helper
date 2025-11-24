let BACKEND_ENDPOINT = `${location.origin}`;

if (BACKEND_ENDPOINT.includes('localhost')) {
  BACKEND_ENDPOINT = 'http://localhost:3000';
}

export {
  BACKEND_ENDPOINT,
};
