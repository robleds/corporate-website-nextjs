import {
  FieldsAttributes,
  FieldsAttributesKeys,
} from "../modules/cards/cardsTypes";

const formatFieldsAttributes = (
  data: Partial<Record<FieldsAttributesKeys, any>>
): FieldsAttributes[] =>
  Object.keys(data).map((key) => ({
    field_id: key as FieldsAttributesKeys,
    field_value: data[key],
  }));

export default formatFieldsAttributes;
