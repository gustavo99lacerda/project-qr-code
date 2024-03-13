import { Box, Stepper } from '@material-ui/core'
import styled from 'styled-components'
import { IStyledProps } from '../../theme/styledProps'
import tokens from '../../theme/tokens.json'

export const BoxContent = styled(Box)`
  &.MuiBox-root{
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: ${tokens['token-neutralcolor-light-100']};
  }
`

export const TextoTitulo = styled.span<IStyledProps>`
  margin: ${props => (props.$margin ? "85px 0px 80px 0px" : "32px 0px 24px 0px")};
  font-weight: 500;
  font-size: ${props => (props.$fontsize ? "24px" : "16px")};
  color: ${tokens['token-neutralcolor-dark-600']};
`

export const BoxPassos = styled(Box) <IStyledProps>`
  &.MuiBox-root{
    margin: ${props => (props.$margin ? "0px 0px 80px 0px" : "0px 0px 32px 0px")};
    align-items: center;
    display: flex;
    flex-direction: ${props => (props.$flexdirection ? "column" : "row")};
  }
`

export const StyledStepper = styled(Stepper) <IStyledProps>`
  &.MuiStepper-root{
    padding: 0px;
    justify-content: space-between;
    width: ${props => (props.$width ? "866px" : "241px")};
    height: ${props => (props.$height ? "fit-content" : "223px")};
  }
  .MuiStepConnector-lineHorizontal {
    border-top-style: solid;
    border-top-width: 1px;
  }
  .MuiStepConnector-line {
    border-color: ${tokens['token-brandcolor-primary-dark']};
  }
  .MuiStepConnector-alternativeLabel {
    top: 28px;
    left: calc(-50% + 22px);
    right: calc(50% + 22px);
  }
  .MuiSvgIcon-root {
    height: ${props => (props.$height ? "56px" : "31px")};
    width: ${props => (props.$width ? "56px" : "31px")};
    color: ${tokens['token-brandcolor-primary-dark']};
  }
  .MuiStepLabel-iconContainer {
    padding-right: 12px;
  }
  .MuiStepLabel-label.MuiStepLabel-active {
    font-size: ${props => (props.$fontsize ? "18px" : "14px")};
    color: ${tokens['token-neutralcolor-dark-500']};
    font-weight: 500;
    line-height: 25px;
  }
  .MuiStepLabel-label.MuiStepLabel-completed {
    font-size: ${props => (props.$fontsize ? "18px" : "14px")};
    color: ${tokens['token-neutralcolor-dark-500']};
    font-weight: 500;
    line-height: 25px;
  }
`
