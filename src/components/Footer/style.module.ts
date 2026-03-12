import styled from 'styled-components'
import { IStyledProps } from '../../theme/styledProps'

export const StyledFooter = styled.footer<IStyledProps>`
  align-items: center;
  justify-content: center;
  display: flex;
  width: 100%;
  min-height: ${props => (props.$height ? "106px" : "98px")};
  padding: ${props => (props.$padding ? "0px 86px 0px 89px" : "0px 24px 0px 24px")};
  background-color: #0d0f14;
`
export const TextoDireitosReservados = styled.span <IStyledProps>`
  font-size: ${props => (props.$fontsize ? "16px" : "12px")};
  font-weight: 300;
  text-align: center;
  width: 100%;
`


