import request from './request';
import {Parking} from '../types';

export const getParkings = async ({page, offset, search}: { page: number; offset: number; search: string; }) => {
const response = await request.get(`parkings?search=${search}&page=${page}&offset=${offset}`);
return response.data;
};

export const getParking = async (idParking: string) => {
const response = await request.get(`parkings/${idParking}`);
return response.data;
};

export const createParking = async (parkingData: Parking) => {
    const formData = new FormData();

    Object.keys(parkingData).forEach((key) => {
        if (key !== "images") {
          if (parkingData[key] !== null && parkingData[key] !== undefined) {
            if (key === "amenitiesParkings") {
                formData.append("amenitiesParkings", JSON.stringify(parkingData[key]));
            } else {
                formData.append(key, parkingData[key].toString());
            }
          }
        }
    });

    if (parkingData.images && parkingData.images.length > 0) {
        parkingData.images.forEach((img, i) => {
          formData.append("images", {
            uri: img.uri,
            name: `parking_${i}.jpg`,
            type: "image/jpeg",
          });
        });
    }

    const response = await request.post('parkings', formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data;
};

export const updateParking = async ({idParking, parkingData}: { idParking: number; parkingData: Parking; }) => {
    const formData = new FormData();

    Object.keys(parkingData).forEach((key) => {
        if (key !== "newImages" && key !== "deleteImages") {
          if (parkingData[key] !== null && parkingData[key] !== undefined) {
            if (key === "amenitiesParkings") {
                formData.append("amenitiesParkings", JSON.stringify(parkingData[key]));
            } else {
                formData.append(key, parkingData[key].toString());
            }
          }
        }
    });

    if (parkingData.deleteImages) {
        parkingData.deleteImages.forEach((id) => {
          formData.append("deleteImages[]", id.toString());
        });
    }

    if (parkingData.newImages) {
        parkingData.newImages.forEach((img, i) => {
          formData.append("images", {
            uri: img.uri,
            name: `new_image_${i}.jpg`,
            type: "image/jpeg",
          });
        });
    }

    const response = await request.patch(`parkings/${idParking}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data;
};

export const deleteParking = async (idParking: string) => {
const response = await request.delete(`parkings/${idParking}`);
return response.data;
};