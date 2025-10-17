// import React, {
//   createContext,
//   useContext,
//   useReducer,
//   useMemo,
//   useEffect,
// } from "react";


// /* Initail State for entire app*/

// const initialState = {
//   settings: {
//     category: "0", //any catrgory selecetd by the user
//     difficulty: "any", //any defficulty
//     amount: 10, // 10 questions
//   },

//   questions: [], //array that stores the fetched que from API

//   currentIndex: 0, // tracks which questions on user

//   score: 0, // tracks total corrected questions

//   loading: false, // Show loading spinner during fetch

//   error: null, // Error message if API fails
// };

// /* Action constants we will dispatch to the reducer */
// // objects that store in key value pair

// const ACTIONS = {
//   SET_SETTINGS: "SET_SETTINGS", // update the quiz optins
//   SET_LOADING: "SET_LOADING", // show spinner
//   SET_QUESTIONS: "SET_QUESTIONS", // store fetch questions
//   NEXT_QUESTION: "NEXT_QUESTION", // movee to the next questions
//   INCREMENT_SCORE: "INCREMENT_SCORE", //add 1 point
//   SET_ERROR: "SET_ERROR", // store api or logic error
//   RESET_QUIZ: "RESET_QUIZ", // go back to intial state
// };

// /* Quiz Reducer Function : Reducer Decides how state changes */

// function quizReducer(state, action) {
//   //it takes current state and action give new state

//   switch (
//     action.type //cheak which action is dispatch
//   ) {
//     case ACTIONS.SET_SETTINGS:
//       return { ...state, settings: { ...state.settings, ...action.payload } };
//     //copy properties of  the current state with a brand new settings using spread oprator
//     //...state.settings keeps existing settings , a.c -> overwrites the changed values send by user

//     case ACTIONS.SET_LOADING:
//       return { ...state, loading: true, error: null };
//       // copy data , fetch -> show spinner and clears prervois error while fetching

//     case ACTIONS.SET_QUESTIONS:
//       return {
//         ...state,
//         questions: action.payload,//contains que fetch from api 
//         currentIndex: 0,//reset to 1st que -> bcz start new quiz begin with 0 que
//         score: 0,//reset user score
//         loading: false,//data is fetch-spinner hide
//         error: null,//clear prevoius error 
//       };

//     case ACTIONS.NEXT_QUESTION:
//       return { ...state, currentIndex: state.currentIndex + 1 };
    
//     case ACTIONS.INCREMENT_SCORE:
//       return {...state,score:state.score+1};

//     case ACTIONS.SET_ERROR:
//       return {...state,loading:false,error:action.payload}; 
      
//     case ACTIONS.RESET_QUIZ:
//      return initialState;//return to function 
    
//     default:
//       return state; //return to current state if unknown action is dispatch  
  
//   }
// }

// /* Create Context*/
// const QuizContext  = createContext(null);

// export function QuizProvider({ children }) {
//   const [state, dispatch] = useReducer(quizReducer, initialState);

//   useEffect(() => {
//     localStorage.setItem("quiz_settings", JSON.stringify(state.settings));
//   }, [state.settings]);

//   const value = useMemo(() => ({ state, dispatch }), [state]);//only calculated when state changes
//     //does not create a new obj{state,dispatch} on every render

//   return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;//wrap the component all children can access state,dispatch
// }


// /* custome hook for consuming context */ 

// export function useQuiz() {
//   const ctx = useContext(QuizContext);//consume context
//   return ctx; //Returns the full context object { state, dispatch }.
// }
// witout review page above code


// with reeview page below code


import React, {
  createContext,
  useContext,
  useReducer,
  useMemo,
  useEffect,
} from "react";

/* ---------------- INITIAL STATE ---------------- */
const initialState = {
  settings: {
    category: "0", // default: any category
    difficulty: "any", // default: any difficulty
    amount: 10, // number of questions
  },

  questions: [], // questions fetched from API
  currentIndex: 0, // track which question user is on
  score: 0, // track total correct answers
  loading: false, // show spinner while fetching
  error: null, // show error message if any
  selectedAnswers: {}, // NEW: store user's selected answers
};

/* ---------------- ACTION TYPES ---------------- */

const ACTIONS = {
  SET_SETTINGS: "SET_SETTINGS",
  SET_LOADING: "SET_LOADING",
  SET_QUESTIONS: "SET_QUESTIONS",
  NEXT_QUESTION: "NEXT_QUESTION",
  INCREMENT_SCORE: "INCREMENT_SCORE",
  SET_SELECTED_ANSWER: "SET_SELECTED_ANSWER", 
  SET_ERROR: "SET_ERROR",
  RESET_QUIZ: "RESET_QUIZ",
  
};

/* ---------------- REDUCER FUNCTION ---------------- */
function quizReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_SETTINGS:
      return {
        ...state,
        settings: { ...state.settings, ...action.payload },
      };

    case ACTIONS.SET_LOADING:
      return { ...state, loading: true, error: null };

    case ACTIONS.SET_QUESTIONS:
      return {
        ...state,
        questions: action.payload,
        currentIndex: 0,
        score: 0,
        selectedAnswers: {}, // reset user selections
        loading: false,
        error: null,
      };

    case ACTIONS.NEXT_QUESTION:
      return { ...state, currentIndex: state.currentIndex + 1 };

    case ACTIONS.INCREMENT_SCORE:
      return { ...state, score: state.score + 1 };

    case ACTIONS.SET_SELECTED_ANSWER:
      return {
        ...state,
        selectedAnswers: {
          ...state.selectedAnswers,
          [action.payload.index]: action.payload.answer,
        },
      };

    case ACTIONS.SET_ERROR:
      return { ...state, loading: false, error: action.payload };

    case ACTIONS.RESET_QUIZ:
      return initialState;

    default:
      return state;
  }
}

/* ---------------- CONTEXT CREATION ---------------- */
const QuizContext = createContext(null);

export function QuizProvider({ children }) {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  // Store settings in localStorage for persistence
  useEffect(() => {
    localStorage.setItem("quiz_settings", JSON.stringify(state.settings));
  }, [state.settings]);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  );
}

/* ---------------- CUSTOM HOOK ---------------- */
export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx)
    throw new Error("useQuiz must be used inside a QuizProvider component.");
  return ctx;
}
