export type FieldsAttributesKeys =
  | "nome_completo_1"
  | "nome_completo"
  | "e_mail"
  | "telefone"
  | "valor_da_conta_mensal"
  | "estado"
  | "cidade";

export interface FieldsAttributes {
  field_id: FieldsAttributesKeys;
  field_value: string;
}

export interface CreateCardDataUnformatted {
  pipeId: number;
  title: string;
  fieldsAttributes: Partial<Record<FieldsAttributesKeys, any>>;
}

export interface CreateCardDataFormatted {
  pipeId: number;
  title: string;
  fieldsAttributes: FieldsAttributes[];
}
