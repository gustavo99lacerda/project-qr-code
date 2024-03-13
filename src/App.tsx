import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { MuiPickersUtilsProvider } from "@material-ui/pickers"
import DateFnsUtils from "@date-io/date-fns"
import pt from 'date-fns/locale/pt';
import es from 'date-fns/locale/es';
import { BrowserRouter } from 'react-router-dom';
import { persistor, store } from '../src/redux/store';
import './App.css';
import Tema from './theme';
import Rotas from './routes';
import ErrorBoundary from './ErrorBoundary';

const App = () => {
  const languageDefault = navigator.language
  document.documentElement.lang = languageDefault;

  return (
    <ErrorBoundary>
      <Tema>
        <MuiPickersUtilsProvider utils={DateFnsUtils} locale={languageDefault === 'pt-BR' ? pt : es}>
          <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
              <BrowserRouter>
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
