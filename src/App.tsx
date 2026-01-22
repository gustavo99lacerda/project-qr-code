import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { MuiPickersUtilsProvider } from "@material-ui/pickers"
import DateFnsUtils from "@date-io/date-fns"
import pt from 'date-fns/locale/pt';
import es from 'date-fns/locale/es';
import enGB from 'date-fns/locale/en-GB';
import { BrowserRouter } from 'react-router-dom';
import { persistor, store } from '../src/redux/store';
import './App.css';
import Tema from './theme';
import Rotas from './routes';
import ErrorBoundary from './ErrorBoundary';

const App = () => {

  const languageDefault = navigator.language
  document.documentElement.lang = languageDefault;

  const returnLocale = () => {
    switch (languageDefault) {
      case 'pt-BR':
        return pt
      case 'es':
        return es
      case 'en-GB':
        return enGB
      default:
        return pt
    }
  }

  return (
    <ErrorBoundary>
      <Tema>
        <MuiPickersUtilsProvider utils={DateFnsUtils} locale={returnLocale()}>
          <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
              <BrowserRouter basename={import.meta.env.BASE_URL}>
                <Rotas />
              </BrowserRouter>
            </PersistGate>
          </Provider>
        </MuiPickersUtilsProvider>
      </Tema>
    </ErrorBoundary>
  );
};

export default App;
