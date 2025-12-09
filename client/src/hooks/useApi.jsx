import axios from 'axios';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export function useApi(resource) {
  const queryClient = useQueryClient();

  const list = useQuery({
    queryKey: [resource],
    queryFn: async () => {
      const res = await axios.get(`http://localhost:3000/api/${resource}`);
      return res.data;
    },
  });

  const create = useMutation({
    mutationFn: async (body) => {
      const res = await axios.post(`http://localhost:3000/api/${resource}`, body);
      return res.data;
    },
    onSuccess: () => queryClient.invalidateQueries([resource]),
  });

  const update = useMutation({
    mutationFn: async ({ id, body }) => {
      const res = await axios.put(
        `http://localhost:3000/api/${resource}/${id}`,
        body,
      );
      return res.data;
    },
    onSuccess: () => queryClient.invalidateQueries([resource]),
  });

  const remove = useMutation({
    mutationFn: async (id) => {
      await axios.delete(`http://localhost:3000/api/${resource}/${id}`);
    },
    onSuccess: () => queryClient.invalidateQueries([resource]),
  });

  return { list, create, update, remove };
}
