import { GridSize } from "@material-ui/core";

export interface IForms {
  margin?: string,
  titulo: string,
  name: string,
  placeholder: string,
  variant: "outlined" | "standard" | "filled" | undefined,
  ocupacao: boolean | GridSize
  onChange?: any
}
