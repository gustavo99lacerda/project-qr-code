import styled from 'styled-components'
import { Box, Grid } from '@material-ui/core'

export const GridContainer = styled(Grid)`
  &.MuiGrid-root {
    display: flex;
    flex-direction: column;
    height: 100vh;
    width: 100%;
  }
`
export const StyledContainer = styled(Box)`
  &.MuiBox-root {
    align-items: center;
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    overflow-x: hidden;
  }
`

export const GridItem = styled(Grid)`
  &.MuiGrid-root {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    height: 100vh;
  }
`
export const BoxContent = styled(Box)`
  flex-direction: column;
  display: flex;
  overflow: auto;
  width: 100%;
  height: 100%;
`
