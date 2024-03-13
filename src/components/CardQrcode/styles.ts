import { Box } from '@material-ui/core'
import styled from 'styled-components'
import { IStyledProps } from '../../theme/styledProps'
import tokens from '../../theme/tokens.json'

export const BoxQrcode = styled(Box) <IStyledProps>`
  &.MuiBox-root{
    padding: ${props => (props.$padding ? "32px 28px 0px 28px" : "24px 16px 0px 16px")};
    border-radius: 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    background: ${tokens['token-neutralcolor-light-100']};
    border: 1px solid #D9D9D9;
    box-shadow: 0px 2px 8px rgba(184, 197, 208, 0.64);
    min-height: ${props => (props.$height ? "268px" : "170px")};
    min-width: ${props => (props.$width ? "264px" : "140px")};
    max-height: ${props => (props.$height ? "268px" : "170px")};
    max-width: ${props => (props.$width ? "264px" : "140px")};
  }
`

export const BoxIcone = styled(Box) <IStyledProps>`
  &.MuiBox-root{
    border-radius: ${props => (props.$borderradius ? "12px" : "8px")};
    display: flex;
    justify-content: center;
    align-items: center;
    border: 1px solid ${tokens['token-brandcolor-primary-dark']};
    height: ${props => (props.$height ? "81px" : "40px")};
    width: ${props => (props.$width ? "81px" : "40px")};
  }
  svg{
    height: ${props => (props.$height ? "30px" : "15px")};
    width: ${props => (props.$width ? "30px" : "15px")};
  }
`

export const TextoTitulo = styled.span<IStyledProps>`
  margin: ${props => (props.$margin ? "16px 0px 0px 0px" : "12px 0px 0px 0px")};
  font-weight: 500;
  font-size: ${props => (props.$fontsize ? "20px" : "14px")};
  color: ${tokens['token-neutralcolor-dark-600']};
`

export const TextoDescricao = styled.span<IStyledProps>`
  width: ${props => (props.$width ? "100%" : "115px")};
  text-align: center;
  margin: ${props => (props.$margin ? "16px 0px 0px 0px" : "8px 0px 0px 0px")};
  font-weight: 500;
  font-size: ${props => (props.$fontsize ? "16px" : "12px")};
  color: ${tokens['token-neutralcolor-dark-500']};
`
