"use strict";
// State manager
function createStore(initialState, reducer) {
    let state = initialState;
    const listeners = [];
    function getState() {
        return state;
    }
    function dispatch(action) {
        const nextState = reducer(state, action);
        if (nextState !== state) {
            state = nextState;
            listeners.forEach(listener => {
                listener(state);
            });
        }
    }
    function subscribe(listener) {
        listeners.push(listener);
        return function unsubscribe() {
            const index = listeners.indexOf(listener);
            if (index !== -1) {
                listeners.splice(index, 1);
            }
        };
    }
    return {
        getState,
        dispatch,
        subscribe
    };
}
// Create a typed Kanban reducer
function kanbanReducer(state, action) {
    switch (action.type) {
        case "ADD_CARD":
            return {
                ...state,
                cards: [...state.cards, action.card]
            };
        case "REMOVE_CARD":
            return {
                ...state,
                cards: state.cards.filter(card => card.id !== action.id)
            };
        case "MOVE_CARD":
            return {
                ...state,
                cards: state.cards.map(card => card.id === action.id ? { ...card, column: action.column } : card)
            };
        default:
            return state;
    }
}
const initialState = {
    cards: [
        {
            id: "1",
            title: "Complete typescript tasks",
            column: "Todo"
        },
        {
            id: "2",
            title: "Review state manager",
            column: "Progress"
        }
    ]
};
const kanbanStore = createStore(initialState, kanbanReducer);
console.log("Initial State:");
console.log(kanbanStore.getState());
const unsubscribe = kanbanStore.subscribe((state) => {
    console.log("State Updated:");
    console.log(state);
});
kanbanStore.dispatch({
    type: "ADD_CARD",
    card: {
        id: "3",
        title: "Complete kanban reducer",
        column: "Todo"
    }
});
kanbanStore.dispatch({
    type: "MOVE_CARD",
    id: "1",
    column: "Done"
});
kanbanStore.dispatch({
    type: "REMOVE_CARD",
    id: "2"
});
console.log("Final State:");
console.log(kanbanStore.getState());
unsubscribe();
kanbanStore.dispatch({
    type: "ADD_CARD",
    card: {
        id: "4",
        title: "Test unsubscribe",
        column: "Todo"
    }
});
console.log("State After Unsubscribe:");
console.log(kanbanStore.getState());
