import { gql } from "@apollo/client";

// TODO: NÃO SEI SE schemas É O MELHOR NOME PARA ESSE ARQUIVO
export const CREATE_CARD = gql`
  mutation createCard(
    $title: String!
    $pipeId: ID!
    $fieldsAttributes: [FieldValueInput]
  ) {
    createCard(
      input: {
        pipe_id: $pipeId
        title: $title
        fields_attributes: $fieldsAttributes
      }
    ) {
      clientMutationId
    }
  }
`;
