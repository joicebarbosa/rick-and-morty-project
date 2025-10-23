// src/lib/apollo-client.ts
import { ApolloClient, InMemoryCache } from "@apollo/client";

// define a URL da API (o endpoint do GraphQL)
const API_URL = "https://rickandmortyapi.com/graphql";

// cria o client Apollo
const client = new ApolloClient({
  uri: API_URL,
  // 'InMemoryCache' é onde o Apollo guarda os dados que já foram buscados
  // Isso ajuda a carregar a informação mais rápido se você buscar o mesmo dado novamente
  cache: new InMemoryCache(),
});

export default client;
