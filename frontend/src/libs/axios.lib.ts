import axios from 'axios';

import { BACKEND_ENDPOINT } from 'src/app/constants';

const axiosInstance = axios.create({
  baseURL: BACKEND_ENDPOINT,
});

/*
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if ([401, 403].includes(status)) {
      store.dispatch(logout());
      return location.href = import.meta.env.BASE_URL;
    }

    if (status >= 500) {
      // store.dispatch(addAlert({
      //   message: 'Произошла ошибка при запросе к серверу',
      //   level: EAlertLevel.ERROR,
      // }));

      console.log()
    }

    return Promise.reject(error);
  }
);
*/

export const requester = axiosInstance;
