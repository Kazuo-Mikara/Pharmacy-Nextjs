import axiosInstance from "../axiosinstance"

export async function getAllMedicines({ sortBy, orderBy ,Category}:{sortBy:string,orderBy:string,Category:string}) {
    const sortByValue = sortBy ?? 'asc';
    const orderByValue = orderBy ?? 'id';
    const activeCategory = Category ?? ""
    const response = await axiosInstance.get(`/medicine?sortBy=${sortByValue}&orderBy=${orderByValue}&category=${activeCategory}`)
    const rawData=response.data;
     
    
    return rawData;
}

export async function fetchMedicineById(id: string | number) {
    const response = await axiosInstance.get(`/medicine/${id}`)
    const raw = response.data;

    return raw;
}


export async function getMedicineCategoryCount() {
    const response = await axiosInstance.get('/medicine/count')
    const rawData=response.data;
    return rawData;
}

export async function reserveMedicineStock(
  id: string,
  quantity: number,
  note?: string,
) {
  const response = await axiosInstance.post(`/medicine/${id}/stock`, {
    action: "reserve",
    quantity,
    note,
  });
  return response.data;
}
