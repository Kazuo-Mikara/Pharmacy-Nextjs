// const fetchGraphQL = async <T>(query: string, variables?: Record<string, unknown>): Promise<T> => {  
//     try {
//         const response = await fetch("http://localhost:4000/graphql", {
//             method: "GET",
//             headers: {
//                 "Content-Type": "application/json",
//             },
//             body: JSON.stringify({
//                 query,
//                 variables,
//             }),
//         });
//         const results = await response.json();
//         console.log(results);
//         if (results.errors) {
//             throw new Error(results.errors[0].message);
//         }
//         return results.data;
//     } catch (error) {
//         throw error;
//     }
// }


// export default fetchGraphQL;

import { ApolloClient, InMemoryCache, HttpLink, gql } from '@apollo/client';

const client = new ApolloClient({
    link: new HttpLink({ uri: 'http://localhost:4000/graphql' }),
    cache: new InMemoryCache(),
})

// client.query({
//     query: gql`
//       query GetMedicines {
//         medicines {
//           id
//           brandName
//           packingSize
//           price
//           category
//         }
//       }
//     `,
// }).then((result: any) => console.log(result?.data?.medicines)).catch((error) => console.log(error));

export default client;
