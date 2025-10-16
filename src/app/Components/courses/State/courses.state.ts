import { Course } from "src/app/Models/course.model"


export interface CoursesState {
    courses: Course[],
    showForm: boolean;
    isEditMode: boolean;
    selectedCourse: Course|null;
}

export const initialState: CoursesState = {
    courses: [
        {
            id: 1,
            title: 'mastring  javascript',
            description: 'a comprehensive course covering es6 features',
            image: './assets/Images/js.png',
            auther: 'John Doe',
            price: 49.99
        },
        {
            id: 2,
            title: 'mastring Angular',
            description: 'a comprehensive course covering angular features',
            image: './assets/Images/angular.jpg',
            auther: 'John Smeth',
            price: 59.99
        },
    ],
    showForm: false,
    isEditMode: false,
    selectedCourse: null
}