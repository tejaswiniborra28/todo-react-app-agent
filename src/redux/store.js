import { createStore, applyMiddleware } from 'redux';
import todoReducer from './todoReducer';
import  createSagaMiddleware from 'redux-saga';

const sagaMiddleware= createSagaMiddleware();
const store = createStore(todoReducer, applyMiddleware(sagaMiddleware));
// sagaMiddleware.run()

export default store;