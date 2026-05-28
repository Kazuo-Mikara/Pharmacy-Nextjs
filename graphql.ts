import { createFileRoute } from '@tanstack/react-router'
import { createYoga, createSchema } from "graphql-yoga"
import { PrismaClient } from "#/generated/prisma/client"
import { PrismaPg } from '@prisma/adapter-pg'


export const Route = createFileRoute('/api/graphql')({
  server: {
    handlers: {
      GET: ({ request }) => yoga.handleRequest(request, {}),
      POST: ({ request }) => yoga.handleRequest(request, {}),
    },
  },
});


const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
})

const prisma = new PrismaClient({ adapter })

const typeDefs = /* GraphQL */ `
  type Property {
    id: Int!
    Address: String!
    Township: String!
    City: String!
    Country: String!
    FloorType: String!
    PropertyType: String!
    Bedrooms: Int!
    Bathrooms: Int!
    Area: String!
    Price: String!
    PriceUnit: String!
    Description: String!
    SpecialFeatures: String!
    Ownership: String!
    Image: String!
    Latitude: Float!
    Longitude: Float!
    FurnishingType: String!
    createdAt: String!
  }

  type Query {
    properties: [Property!]!
    property(id: Int!): Property
  }
`;

const resolvers = {
  Query: {
    properties: async () => {
      return await prisma.property.findMany();
    },
    property: async (_: any, { id }: { id: number }) => {
      return await prisma.property.findUnique({
        where: { id },
      });
    }
  },
  Property: {
    Price: (parent: any) => parent.Price.toString(),
    Latitude: (parent: any) => Number(parent.Latitude),
    Longitude: (parent: any) => Number(parent.Longitude),
    createdAt: (parent: any) => parent.createdAt.toISOString(),
  },
};

const graphqlEndpoint = '/api/graphql';
const fetchAPI = { Response }
const yoga = createYoga({ schema: createSchema({ typeDefs, resolvers }), graphqlEndpoint: graphqlEndpoint, fetchAPI: fetchAPI })

