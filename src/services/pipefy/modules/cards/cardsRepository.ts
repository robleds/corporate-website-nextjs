import pipefyClient from "services/pipefy";
import formatFieldsAttributes from "services/pipefy/utils/formatFieldsAttributes";

import { CREATE_CARD } from "./cardsSchemas";
import {
  CreateCardDataFormatted,
  CreateCardDataUnformatted,
} from "./cardsTypes";

export const createCard = ({
  fieldsAttributes,
  ...data
}: CreateCardDataUnformatted) =>
  pipefyClient.mutate<any, CreateCardDataFormatted>({
    mutation: CREATE_CARD,
    variables: {
      ...data,
      fieldsAttributes: formatFieldsAttributes(fieldsAttributes),
    },
  });
