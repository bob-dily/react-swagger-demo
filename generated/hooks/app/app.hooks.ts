// App API Hooks
import { useQuery, useMutation, useQueryClient } from 'react-query';
import axios from 'axios';

export const useGetHello = () => {
  return useQuery({
    queryKey: ['AppController_getHello'],
    queryFn: async () => {
      const response = await axios.get<any>(`/`);
      return response.data;
    },
  });
};

