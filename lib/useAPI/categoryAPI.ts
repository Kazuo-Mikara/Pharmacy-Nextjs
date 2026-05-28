import axiosInstance from "../axiosinstance";

export async function getAllCategories() {
    const response = await axiosInstance.get('/category')
    const rawData = response.data;
    return rawData;
}

