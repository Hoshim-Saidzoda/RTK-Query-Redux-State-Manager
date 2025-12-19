import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const todosAPI = createApi({
  reducerPath: "todosAPI",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://37.27.29.18:8001/api",
  }),
  tagTypes: ["Todos"],
  endpoints: (builder) => ({
    getTodos: builder.query({
  query: () => "/to-dos",
  providesTags: ["Todos"],
}),

     addTodo: builder.mutation({
      query: ({ name, description, images }) => {
        const formData = new FormData();
        formData.append("Name", name);
        formData.append("Description", description);

        images.forEach((img) => {
          formData.append("Images", img);
        });

        return {
          url: "/to-dos",
          method: "POST",
          body: formData,
        };
      },
      invalidatesTags: ["Todos"],
    }),

 editTodo: builder.mutation({
  query: ({ id, name, description }) => ({
    url: "/to-dos",
    method: "PUT",
    body: {
      id,
      name,
      description,
    },
    headers: {
      "Content-Type": "application/json",
    },
  }),
  invalidatesTags: ["Todos"],
}),




     deleteTodo: builder.mutation({
      query: (id) => ({
        url: `/to-dos/?id=${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Todos"],
    }),

   addImage: builder.mutation({
  query: ({ id, image }) => {
    const formData = new FormData();
    formData.append("Images", image);  

    return {
      url: `/to-dos/${id}/images`,
      method: "POST",
      body: formData,
    };
  },
  invalidatesTags: ["Todos"],
}),


deleteImage: builder.mutation({
  query: (imageId) => ({
    url: `/to-dos/images/${imageId}`,
    method: "DELETE",
  }),
  invalidatesTags: ["Todos"],
}),

completed: builder.mutation({
  query: (id) => ({
    url: `/to-dos/completed?id=${id}`,  
    method: 'PUT',
  }),
  invalidatesTags: ['Todos'],
})



  }),
});

export const {
  useGetTodosQuery,
  useAddTodoMutation,
  useEditTodoMutation,
  useDeleteTodoMutation,
  useAddImageMutation,
  useDeleteImageMutation,
   useCompletedMutation,
} = todosAPI;
