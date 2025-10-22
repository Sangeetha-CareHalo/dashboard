import { api } from "./client";

export const addWebinar = async (data: FormData) => {
  return api.post(`/webinars`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const getWebinars = async () => {
  const { data } = await api.get(`/webinars`);
  return data;
};

export const getWebinar = async (id: string) => {
  const { data } = await api.get(`/webinars/${id}`);
  return data;
};

export const updateWebinar = async (id: string, data: FormData) => {
  return api.put(`/webinars/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const deleteWebinar = async (id: string) => {
  return api.delete(`/webinars/${id}`);
};

export const getRecentsWebinars = async () => {
  const { data } = await api.get(`/webinars/recents`);
  return data;
};
