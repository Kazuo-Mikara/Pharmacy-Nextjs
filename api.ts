import { request, gql } from 'graphql-request'

const GQL_ENDPOINT = 'http://localhost:3000/api/graphql'

// Define the GraphQL documents
const GET_PROPERTIES = gql`
  query {
    properties {
      id
      Address
      Price
      PriceUnit
      City
      Township
      Bedrooms
      Bathrooms
      Latitude
      Longitude
      Area
      Image
      PropertyType
    }
  }
`

const GET_PROPERTY = gql`
  query($id: Int!) {
    property(id: $id) {
      id
      Address
      Price
      PriceUnit
      Description
      Township
      City
      Country
      FloorType
      PropertyType
      Bedrooms
      Bathrooms
      Area
      SpecialFeatures
      Ownership
      Image
      Latitude
      Longitude
      FurnishingType
    }
  }
`

export const PropertyAPI = {
    fetchProperties: async () => {
        try {

            const data: any = await request(GQL_ENDPOINT, GET_PROPERTIES)
            return data.properties
        } catch (error) {
            console.error("Error fetching properties:", error);
            throw error;

        }
    },
    fetchProperty: async (id: number) => {
        try {

            const data: any = await request(GQL_ENDPOINT, GET_PROPERTY, { id })
            return data.property
        }
        catch (error) {
            console.error("Error fetching property:", error);
            throw error;

        }
    }
}