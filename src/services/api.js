import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL,
    prepareHeaders: (headers, { getState }) => {
        const token = getState().auth.token;
        if (token) {
            headers.set('authorization', `Bearer ${token}`);
        }
        return headers;
    },
});

export const api = createApi({
    reducerPath: 'api',
    baseQuery,
    tagTypes: ['User', 'Class', 'Task', 'Timetable'],
    endpoints: (builder) => ({
        // Auth endpoints
        login: builder.mutation({
            query: (credentials) => ({
                url: '/auth/login',
                method: 'POST',
                body: credentials,
            }),
        }),
        // Register removed
        getCurrentUser: builder.query({
            query: () => '/auth/me',
            providesTags: ['User'],
        }),

        // Institution endpoints
        addStudentFamily: builder.mutation({
            query: (data) => ({
                url: '/institution/add-student-family',
                method: 'POST',
                body: data,
            }),
        }),

        // Class endpoints
        getClasses: builder.query({
            query: () => '/classes',
            providesTags: ['Class'],
        }),

        // Task endpoints
        getTasks: builder.query({
            query: () => '/tasks',
            providesTags: ['Task'],
        }),
        createTask: builder.mutation({
            query: (task) => ({
                url: '/tasks',
                method: 'POST',
                body: task,
            }),
            invalidatesTags: ['Task'],
        }),
        updateTask: builder.mutation({
            query: ({ id, ...task }) => ({
                url: `/tasks/${id}`,
                method: 'PUT',
                body: task,
            }),
            invalidatesTags: ['Task'],
        }),

        // Timetable endpoints
        getTimetable: builder.query({
            query: () => '/timetable',
            providesTags: ['Timetable'],
        }),
    }),
});

export const {
    useLoginMutation,
    useGetCurrentUserQuery,
    useAddStudentFamilyMutation,
    useGetClassesQuery,
    useGetTasksQuery,
    useCreateTaskMutation,
    useUpdateTaskMutation,
    useGetTimetableQuery,
} = api;
