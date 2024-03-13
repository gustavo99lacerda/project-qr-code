import { Step, StepLabel } from '@material-ui/core';
import { useHooks } from '../../hooks/useHooks';
import { BoxContent, TextoTitulo, BoxPassos, StyledStepper } from './styles';

export function ComoCriarSeuQrcode() {

  const { mediaQuery, translation } = useHooks()

  return (
    <BoxContent
      id="como-funciona">
      <TextoTitulo
        $fontsize={mediaQuery}
        $margin={mediaQuery}>
        {translation("como_criar.titulo")}
      </TextoTitulo>
      <BoxPassos
        $margin={mediaQuery}
        $flexdirection={mediaQuery}>
        <StyledStepper
          $fontsize={mediaQuery}
          connector={mediaQuery ? undefined : <></>}
          orientation={mediaQuery ? "horizontal" : "vertical"}
          alternativeLabel={!!mediaQuery}
          $height={mediaQuery}
          $width={mediaQuery}>
          <Step active>
            <StepLabel>
              {translation("como_criar.escolha")}
            </StepLabel>
          </Step>
          <Step active>
            <StepLabel>
              {translation("como_criar.insira")}
            </StepLabel>
          </Step>
          <Step active>
            <StepLabel>
              {translation("como_criar.clique")}
            </StepLabel>
          </Step>
          <Step completed>
            <StepLabel>
              {translation("como_criar.seu_qrcode")}
            </StepLabel>
          </Step>
        </StyledStepper>
      </BoxPassos>
    </BoxContent>
  )
}

export default ComoCriarSeuQrcode
