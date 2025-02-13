import request from "./request.ts";

export const getCountries = async ({
  page,
  offset,
  search,
}: {
  page: number;
  offset: number;
  search: string;
}) => {
  const response = await request.get(
    `countries?search=${search}&page=${page}&offset=${offset}`
  );
  return response.data;
};

export const getCities = async ({
  page,
  offset,
  search,
}: {
  page: number;
  offset: number;
  search: string;
}) => {
  const response = await request.get(
    `cities?search=${search}&page=${page}&offset=${offset}`
  );
  return response.data;
};

export const getCommunes = async ({
  page,
  offset,
  search,
}: {
  page: number;
  offset: number;
  search: string;
}) => {
  const response = await request.get(
    `communes?search=${search}&page=${page}&offset=${offset}`
  );
  return response.data;
};

export const getNeighborhoods = async ({
  page,
  offset,
  search,
}: {
  page: number;
  offset: number;
  search: string;
}) => {
  const response = await request.get(
    `neighborhoods?search=${search}&page=${page}&offset=${offset}`
  );
  return response.data;
};

export const getDepartmentsByCountry = async (idCountry: number) => {
  const response = await request.get(
    `departments/getDepartmentsByCountry/${idCountry}`
  );
  return response.data;
};

export const getCitiesByDepartment = async (idDepartment: number) => {
  const response = await request.get(
    `cities/getCitiesByDepartment/${idDepartment}`
  );
  return response.data;
};

export const getCommunesByCity = async (idCity: number) => {
  const response = await request.get(`communes/getCommunesByCity/${idCity}`);
  return response.data;
};

export const getNeighborhoodsByCommune = async (idCommune: number) => {
  const response = await request.get(
    `neighborhoods/getNeighborhoodsByCommune/${idCommune}`
  );
  return response.data;
};

export const getDistrictsByDepartment = async (idDepartment: number) => {
  const response = await request.get(
    `districts/getDistrictsByDepartment/${idDepartment}`
  );
  return response.data;
};
