import { counterReducer } from "../Components/counter/State/counter.reducer";
import { CounterState } from "../Components/counter/State/counter.state";
import { coursesReducer } from "../Components/courses/State/courses.reducer";
import { CoursesState } from "../Components/courses/State/courses.state";


export interface AppState {
    counter: CounterState,
    courses: CoursesState
}


export const appReducer = {
    counter: counterReducer,
    courses: coursesReducer
}