import { api } from "./client";

export const addBlog = async (data: FormData) => {
  return api.post(`/blogs`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const getBlogs = async () => {
  const { data } = await api.get(`/blogs`);
  return data;
};

export const getBlog = async (id: string) => {
  const { data } = await api.get(`/blogs/${id}`);
  return data;
};

export const updateBlog = async (id: string, data: FormData) => {
  return api.put(`/blogs/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const deleteBlog = async (id: string) => {
  return api.delete(`/blogs/${id}`);
};

export const getRecentsBlogs = async () => {
  const { data } = await api.get(`/blogs/recents`);
  return data;
};
