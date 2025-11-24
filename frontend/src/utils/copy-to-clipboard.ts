import { store } from '../app/store';
import { addAlert } from 'src/features/alerts/alerts.slice';

import { EAlertLevel } from 'src/features/alerts/interfaces/alert-level.enum';

export const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);

    store.dispatch(addAlert({
      message: 'Скопировано',
      level: EAlertLevel.SUCCESS,
    }));
  } catch (err) {
    store.dispatch(addAlert({
      message: 'Не получилось скопировать',
      level: EAlertLevel.ERROR,
    }));
  }
};