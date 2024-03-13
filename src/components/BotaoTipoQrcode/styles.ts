import { Fab } from '@material-ui/core'
import styled from 'styled-components'
import { IStyledProps } from '../../theme/styledProps'
import tokens from '../../theme/tokens.json'

export const FabStyled = styled(Fab) <IStyledProps>`
  &.MuiFab-root{
    padding: 0px 0px 0px 15px;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    min-width: ${props => (props.$width ? "140px" : "135px")};
    height: ${props => (props.$height ? "68px" : "57px")};
    background-color: ${tokens['token-neutralcolor-light-100']};
    border-radius: 8px;
    box-shadow: 0px 2px 4px rgba(217, 217, 217, 0.56);
    text-transform: none;
  }

  :hover{
    background-color: ${tokens['token-neutralcolor-light-100']};
  }
  svg{
    height: ${props => (props.$height ? "24px" : "20px")};
    width: ${props => (props.$width ? "24px" : "20px")};
  }
`

export const Texto = styled.span<IStyledProps>`
  margin: ${props => (props.$margin ? "0px 0px 0px 8px" : "0px 0px 0px 6px")};
  font-weight: 500;
  font-size: ${props => (props.$fontsize ? "14px" : "12px")};
  color: ${tokens['token-brandcolor-primary-dark']};
`
