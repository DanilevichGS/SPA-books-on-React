import './App.css'
import store from './Redux/store'
import { Provider } from 'react-redux';
import Router  from './Router'

function App() {

  return (
    <>
      <Provider store={store}>
        <Router />
      </Provider>
    </>
  )
}

export default App
