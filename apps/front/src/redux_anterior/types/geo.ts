export interface Country {
  idCountry: number;
  name: string;
}

export interface Commune {
  idCommune: number;
  name: string;
  idCity: number;
}

export interface City {
  idCity: number;
  name: string;
  idDepartment: number;
}

export interface Department {
  idDepartment: number;
  name: string;
}

export interface Neighborhood {
  idNeighborhood: number;
  name: string;
  idCommune: number;
}

export interface District {
  idDistrict: number;
  name: string;
  code: string;
  code2: string;
  idDepartment: number;
}
