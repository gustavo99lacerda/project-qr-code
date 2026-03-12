
import ComoCriarSeuQrcode from '../components/ComoCriarSeuQrcode'
import EscolheQrcode from '../components/EscolheQrcode'
import Footer from '../components/Footer'
import Header from '../components/Header'
import TiposQrcode from '../components/TiposQrcode'
import { BoxContent, StyledContainer, GridContainer } from './styles'

export function PaginaInicial() {
  return (
    <GridContainer container>
      <StyledContainer>
        <Header />
        <BoxContent>
          <EscolheQrcode />
          <ComoCriarSeuQrcode />
          <TiposQrcode />
          <Footer />
        </BoxContent>
      </StyledContainer>
    </GridContainer>
  )
}

export default PaginaInicial
