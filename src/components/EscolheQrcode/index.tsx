import { Menu } from '@material-ui/core';
import { useSelector } from 'react-redux';
import React from 'react';
import { QRCodeSVG, QRCodeCanvas } from 'qrcode.react';
import tokens from '../../theme/tokens.json'
import { listaDeIcones } from '../../assets';
import { useHooks } from '../../hooks/useHooks';
import BotaoTipoQrcode from '../BotaoTipoQrcode';
import { FormEmail } from '../Formularios/formEmail';
import { FormEvento } from '../Formularios/formEvento';
import { FormTelefone } from '../Formularios/formTelefone';
import { FormTexto } from '../Formularios/formTexto';
import { FormUrl } from '../Formularios/formUrl';
import { FormVcard } from '../Formularios/formVcard';
import { FormWhatsapp } from '../Formularios/formWhatsapp';
import { FormWifi } from '../Formularios/formWifi';
import {
  BoxBotoesForms,
  BoxQrcodeBotao,
  BoxBotoes,
  Container,
  Content,
  TextoTitulo,
  BotaoDownloadQrcode,
  DivQrcode,
  MenuItemStyled
} from './styles';
import { RootState } from '../../redux/store';
import IconeDownload from '../../assets/IconeDownload';
import IconeArrowDown from '../../assets/IconeArrowDown';
import { FormGps } from '../Formularios/formGps';

export function EscolheQrcode() {

  const { mediaQuery, translation } = useHooks()
  const { forms, iconQrcode } = useSelector((state: RootState) => state)
  const [botaoSelecionado, setbotaoSelecionado] = React.useState("url")
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const abreMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const fechaMenu = () => {
    setAnchorEl(null);
  };

  const listaBotoesQrcode = [
    { icone: listaDeIcones.iconeUrl(), texto: translation("escolhe_qrcode.url"), valor: "url", selecionado: false },
    { icone: listaDeIcones.iconeWhatsapp(), texto: translation("escolhe_qrcode.whatsapp"), valor: "whatsapp", selecionado: false },
    { icone: listaDeIcones.iconeTexto(), texto: translation("escolhe_qrcode.texto"), valor: "texto", selecionado: false },
    { icone: listaDeIcones.iconeVcard(), texto: translation("escolhe_qrcode.vcard"), valor: "vcard", selecionado: false },
    { icone: listaDeIcones.iconeEvento(), texto: translation("escolhe_qrcode.evento"), valor: "evento", selecionado: false },
    { icone: listaDeIcones.iconeEmail(), texto: translation("escolhe_qrcode.email"), valor: "email", selecionado: false },
    { icone: listaDeIcones.iconeTelefone(), texto: translation("escolhe_qrcode.telefone"), valor: "telefone", selecionado: false },
    { icone: listaDeIcones.iconeWifi(), texto: translation("escolhe_qrcode.wifi"), valor: "wifi", selecionado: false },
    { icone: listaDeIcones.iconeGps(), texto: translation("escolhe_qrcode.gps"), valor: "gps", selecionado: false }
  ]

  const renderizaFormulario = () => {
    switch (botaoSelecionado) {
      case "url":
        return <FormUrl />
      case "whatsapp":
        return <FormWhatsapp />
      case "texto":
        return <FormTexto />
      case "vcard":
        return <FormVcard />
      case "evento":
        return <FormEvento />
      case "email":
        return <FormEmail />
      case "telefone":
        return <FormTelefone />
      case "wifi":
        return <FormWifi />
      case "gps":
        return <FormGps />
      default:
        return <></>
    }
  }

  const renderizaQrcode = () => {
    switch (forms.formSelecionado) {
      case "url":
        return forms.url.conteudo
      case "email":
        return `mailto:${forms.email.destinatario}?subject=${forms.email.assunto}&body=${forms.email.mensagem}`
      case "whatsapp":
        return `https://wa.me/55${forms.whatsapp.numero}?text=${forms.whatsapp.mensagem}`
      case "telefone":
        return `tel:${forms.telefone.numero}`
      case "wifi":
        return `WIFI:S:${forms.wifi.nome};T:<WPA>;P:${forms.wifi.senha};;`
      case "texto":
        return forms.texto.conteudo
      case "vcard":
        return ["BEGIN:VCARD",
          "VERSION:4.0",
          `N:${forms.vcard.sobrenome};${forms.vcard.nome}`,
          `FN:${forms.vcard.nome} ${forms.vcard.sobrenome}`,
          `ROLE:${forms.vcard.cargo}`,
          `ORG:${forms.vcard.empresa}`,
          `EMAIL:${forms.vcard.email}`,
          `TEL:${forms.vcard.telefone}`,
          `ADR:${forms.vcard.endereco} ${forms.vcard.cidade} ${forms.vcard.cep};`,
          "END:VCARD"].join("\n")
      case "evento":
        return [
          `BEGIN:VCALENDAR`,
          `VERSION:1.0`,
          `BEGIN:VEVENT`,
          `DTSTART:${forms.evento.dataInicio}T${forms.evento.horarioInicio}`,
          `DTEND:${forms.evento.dataTermino}T${forms.evento.horarioTermino}`,
          `SUMMARY:${forms.evento.nome}`,
          `LOCATION:${forms.evento.local}`,
          `DESCRIPTION:`,
          `END:VEVENT`,
          `END:VCALENDAR`
        ].join("\n")
      case "gps":
        return `http://maps.google.com/maps?q=loc:${forms.gps.latitude},${forms.gps.longitude}`
      default:
        return ""
    }
  }

  const downloadQRCodePNG = () => {
    const canvas = document.getElementById("qrcodecanvas") as HTMLCanvasElement;
    const pngUrl = canvas!
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");
    const downloadLink = document.createElement("a");
    downloadLink.href = pngUrl;
    downloadLink.download = `qrcode.png`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    fechaMenu()
  };

  const downloadQRCodeSVG = () => {
    const qrcodesvg = document.getElementById("qrcode");
    const qrcodesvgstring = (new XMLSerializer()).serializeToString(qrcodesvg!);
    const downloadLink = document.createElement("a");
    const file = new Blob([qrcodesvgstring], {
      type: "text/plain"
    });
    downloadLink.href = URL.createObjectURL(file);
    downloadLink.download = "qrcode.svg";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    fechaMenu()
  };

  return (
    <Container
      $padding={mediaQuery}>
      <Content
        $flexdirection={mediaQuery}
        $padding={mediaQuery}>
        <BoxBotoesForms
          $padding={mediaQuery}
          $width={mediaQuery}>
          <TextoTitulo
            $fontsize={mediaQuery}
            $margin={mediaQuery}>
            {translation("escolhe_qrcode.titulo")}
          </TextoTitulo>
          <BoxBotoes
            $padding={mediaQuery}
            $flexwrap={mediaQuery}
            $gap={mediaQuery}>
            {listaBotoesQrcode.map((item, index) => (
              <BotaoTipoQrcode
                key={index}
                icone={item.icone}
                selecionado={botaoSelecionado === item.valor}
                onClick={() => {
                  setbotaoSelecionado(item.valor)
                }}
                texto={item.texto} />
            ))}
          </BoxBotoes>
          <>
            {renderizaFormulario()}
          </>
        </BoxBotoesForms>
        <BoxQrcodeBotao
          $padding={mediaQuery}
          $margin={mediaQuery}>
          <DivQrcode
            $height={mediaQuery}
            $width={mediaQuery}>
            <QRCodeCanvas
              bgColor='white'
              fgColor={renderizaQrcode() === "" ? tokens['token-neutralcolor-dark-100'] : "#000000"}
              size={mediaQuery ? 200 : 180}
              id='qrcodecanvas'
              value={renderizaQrcode()}
              includeMargin={true}
              level='H'
              imageSettings={iconQrcode.gerarIcon ? {
                excavate: true,
                height: 45,
                width: 45,
                src: iconQrcode.imgAGerar
              } : undefined}
            />
            <QRCodeSVG
              style={{ display: "none" }}
              bgColor='transparent'
              size={mediaQuery ? 200 : 180}
              id='qrcode'
              value={renderizaQrcode()}
              includeMargin={true}
              level='H'
              imageSettings={iconQrcode.gerarIcon ? {
                excavate: true,
                height: 45,
                width: 45,
                src: iconQrcode.imgAGerar
              } : undefined}
            />
          </DivQrcode>
          <BotaoDownloadQrcode
            $margin={mediaQuery}
            $height={mediaQuery}
            $width={mediaQuery}
            $padding={mediaQuery}
            disabled={renderizaQrcode() === ""}
            aria-controls={open ? 'basic-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            onClick={abreMenu}>
            <IconeDownload />
            {translation("botao.download")}
            <IconeArrowDown />
          </BotaoDownloadQrcode>
          <Menu
            id="basic-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={fechaMenu}
            getContentAnchorEl={null}
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            transformOrigin={{ vertical: "top", horizontal: "center" }}
            MenuListProps={{ 'aria-labelledby': 'basic-button' }}>
            <MenuItemStyled onClick={downloadQRCodePNG}>
              <IconeDownload />
              {translation("botao.png")}
            </MenuItemStyled>
            <MenuItemStyled onClick={downloadQRCodeSVG}>
              <IconeDownload />
              {translation("botao.svg")}
            </MenuItemStyled>
          </Menu>
        </BoxQrcodeBotao>
      </Content>
    </Container>
  )
}

export default EscolheQrcode
