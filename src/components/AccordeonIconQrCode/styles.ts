import { Accordion } from '@material-ui/core'
import styled from 'styled-components'

export const SAccordion = styled(Accordion)`
  &.MuiAccordion-root {
    transition: none;
    border-radius: 0.5rem;
    border: 1px solid #AEC3D2;
    background: #FFF;
    margin: 2rem 0 0 0;
    width: 100%;
    min-height: 56px;
  }

  &.MuiAccordion-root.Mui-expanded {
    margin: 2rem 0 0 0;
  }

  &.MuiPaper-elevation1 {
    box-shadow: none;
  }

  .MuiAccordionDetails-root {
    padding: 0px 16px 16px 16px;
  }

  .MuiIconButton-edgeEnd {
    margin-right: 0;
  }

  .MuiIconButton-root {
    padding: 0px;
  }

  .MuiAccordionSummary-root {
    min-height: 56px;
  }

  .MuiAccordionSummary-root.Mui-expanded {
    padding: 16px 16px 24px 16px;
  }

  .MuiAccordionSummary-content.Mui-expanded {
    margin: 0;
  }
  .MuiAccordionSummary-content {
    align-items: center;
  }

  .MuiAccordionDetails-root {
    flex-direction: column;
  }

  .title {
    color: #1F2933;
    /* font-size: 1.25rem; */
    font-style: normal;
    font-weight: 500;
    line-height: 120%;
    margin-left: 0.5rem;
  }

  .content-infos {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    width: 100%;
    gap: 1rem;
    margin: 0 0 1rem 0;
  }

  .text-infos {
    display: flex;
    flex-wrap: wrap;
    flex-direction: column;
  }

  .info-one {
    color: #35424F;
    font-size: 1rem;
    font-weight: 500;
    line-height: 120%; /* 1.2rem */
    margin: 0 0 0.5rem 0;
  }
  .info-two {
    color: #35424F;
    font-size: 0.875rem;
    font-weight: 300;
    line-height: 136%; /* 1.19rem */
  }

  .content-input {
    label {
      display: inline-block;
      padding: 0.75rem 1rem;
      background-color: transparent;
      border-radius: 4px;
      color: #02226A;
      font-size: 0.875rem;
      font-style: normal;
      font-weight: 500;
      line-height: 100%; /* 0.875rem */
      border: 1px solid #02226A;
      cursor: pointer;
    }

    input {
      display: none;
    }
  }

  .content-img-standard {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    .selected.MuiIconButton-root,
    .not-selected.MuiIconButton-root {
      padding: 1rem;
      border-radius: 0.5rem;
      border: 1px solid #AEC3D2;
      min-height: 57px;
      min-width: 57px;
    }
    .selected.MuiIconButton-root {
      border: 1px solid #043D94;
      background: #D8E9F1;
    }

    img {
      max-height: 24px;
      max-width: 25px;
    }
  }

  .icons-standard {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
`
