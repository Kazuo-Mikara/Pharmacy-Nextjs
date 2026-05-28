import { useQuery } from "@tanstack/react-query"
import { PropertyAPI } from "#/lib/api"

export const usePropertyData = () => {
    return {
        useProperties: () => {
            return useQuery({
                queryKey: ['properties'],
                queryFn: PropertyAPI.fetchProperties,
            })
        },
        useProperty: (id: number) => {
            return useQuery({
                queryKey: ['property', id],
                queryFn: () => PropertyAPI.fetchProperty(id),
                enabled: !!id,
            })
        }
    }
}