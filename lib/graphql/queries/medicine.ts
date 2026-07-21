import { gql } from "@apollo/client";

export const GET_MEDICINE_FOR_SHOP_PAGE = gql`
      query GetMedicines {
        medicines {
          id
          brandName
          packingSize
          price
          quantity
          category
          imageName 
          isAvailable
        }                                                       
      }
    `;  