import request from './request.ts';

export const getDashboard = async (data: any) => {
  const response = await request.post(
    `dashboard`,
    data
  );
  return response.data;
};

export const getDashboardByCommune = async (data: any) => {
  const response = await request.post(
    `dashboard/commune`,
    data
  );
  return response.data;
};