// Config API Hooks
import { useQuery, useMutation, useQueryClient } from 'react-query';
import axios from 'axios';
import type { UserConfig, NotificationSettings, Preferences } from './config.types';

export interface GetConfigParams {
  userId?: number;
}

export interface UpdateConfigParams {
  userId: number;
}

export const useGetConfig = (params: GetConfigParams) => {
  return useQuery({
    queryKey: ['ConfigController_getConfig', params],
    queryFn: async () => {
      const response = await axios.get<UserConfig[]>(`/api/config`, { params });
      return response.data;
    },
  });
};

export const useUpdateConfig = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ params, data }: { params: UpdateConfigParams; data: any }) => {
      const response = await axios.put<UserConfig>(`/api/config/${params.userId}`, data);
      return response.data;
    },
    onSuccess: () => {
      // Invalidate and refetch related queries
      queryClient.invalidateQueries({ queryKey: ['ConfigController_updateConfig'] });
    },
  });
};

