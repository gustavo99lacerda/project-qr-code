import { Button, Grid } from '@material-ui/core'
import { Form } from '@unform/web'
import styled from 'styled-components'
import { IStyledProps } from '../../theme/styledProps'
import tokens from '../../theme/tokens.json'

export const FormStyled = styled(Form) <IStyledProps>`
  display: flex;
  flex-direction: column;
  align-items: ${props => (props.$alignitens ? "flex-start" : "center")};
  width: ${props => (props.$width ? "624px" : "100%")};
  .map-container{
    border: 5px solid white;
    border-radius: 4px;
    margin:${props => (props.$margin ? "32px 0px 0px 0px" : "16px 0px 0px 0px")};
    width:${props => (props.$width ? "623px" : "100%")};
    height:${props => (props.$height ? "338px" : '157px')}
  }
  .autocomplete{
    .MuiInputBase-root{
      padding: 8px;
      background-color: white;
    }
  }
`

export const TextoInformativo = styled.span<IStyledProps>`
  font-weight: 400;
  align-self: flex-start;
  margin: 2px 0 0 0;
  font-size: 12px;
  color: ${tokens['token-neutralcolor-dark-400']};
`

export const Botao = styled(Button) <IStyledProps>`
  &.MuiButton-root:hover,
  &.MuiButton-root {
    margin: 32px 0px 0px 0px;
    text-transform: none;
    border-radius: 4px;
    height: 46px;
    width: 249px;
    background-color: ${tokens['token-brandcolor-primary-dark']};
    color: ${tokens['token-neutralcolor-light-100']};
  }
`

export const GridStyled = styled(Grid) <IStyledProps>`
  &.MuiGrid-container{
    gap: ${props => props.gap};
  }
`
export const DivMap = styled.div <IStyledProps>`
  height: 500px;
  width: 500px;
`
