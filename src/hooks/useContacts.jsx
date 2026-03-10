import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import React from "react";

const API_URL = "https://jsonplaceholder.typicode.com/users";

const useContacts = () => {
  const queryClient = useQueryClient();

  const {
    data: contacts,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["contacts"],
    queryFn: async () => {
      const res = await axios.get(API_URL);
      return res.data || [];
    },
  });

  const createMutation = useMutation({
    mutationFn: (newContact) => axios.post(API_URL, newContact),
    onSuccess: () => queryClient.invalidateQueries([contacts]),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => axios.delete(`${API_URL}/${id}`),
    onSuccess: () => queryClient.invalidateQueries([contacts]),
  });

  return { contacts, isLoading, isError, createMutation, deleteMutation };
};

export default useContacts;
