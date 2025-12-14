// Users API Hooks
import { useQuery, useMutation, useQueryClient } from 'react-query';
import axios from 'axios';
import type { User } from './users.types';

export interface QueryUserInfoParams {
  id?: number;
  name?: string;
}

export const useQueryUserInfo = (params: QueryUserInfoParams) => {
  return useQuery({
    queryKey: ['UserController_queryUserInfo', params],
    queryFn: async () => {
      const response = await axios.get<User[]>(`/api/queryUserInfo`, { params });
      return response.data;
    },
  });
};

