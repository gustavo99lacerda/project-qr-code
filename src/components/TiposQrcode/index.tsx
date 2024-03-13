import React from 'react';
import { useHooks } from '../../hooks/useHooks';
import CardQrcode from '../CardQrcode';
import { Container, Content, TextoTitulo } from './styles';
import { listaDeIcones } from '../../assets';

export function TiposQrcode() {

  const { mediaQuery, translation } = useHooks()

  const listaTiposQrcode = [
    { icone: listaDeIcones.iconeUrl(), titulo: translation("tipos_qrcode.url"), texto: translation("tipos_qrcode.url_desc") },
    { icone: listaDeIcones.iconeWhatsapp(), titulo: translation("tipos_qrcode.whatsapp"), texto: translation("tipos_qrcode.whatsapp_desc") },
    { icone: listaDeIcones.iconeTexto(), titulo: translation("tipos_qrcode.texto"), texto: translation("tipos_qrcode.texto_desc") },
    { icone: listaDeIcones.iconeVcard(), titulo: translation("tipos_qrcode.vcard"), texto: translation("tipos_qrcode.vcard_desc") },
    { icone: listaDeIcones.iconeEvento(), titulo: translation("tipos_qrcode.evento"), texto: translation("tipos_qrcode.evento_desc") },
    { icone: listaDeIcones.iconeEmail(), titulo: translation("tipos_qrcode.email"), texto: translation("tipos_qrcode.email_desc") },
    { icone: listaDeIcones.iconeTelefone(), titulo: translation("tipos_qrcode.telefone"), texto: translation("tipos_qrcode.telefone_desc") },
    { icone: listaDeIcones.iconeWifi(), titulo: translation("tipos_qrcode.wifi"), texto: translation("tipos_qrcode.wifi_desc") },
    { icone: listaDeIcones.iconeGps(), titulo: translation("tipos_qrcode.gps"), texto: translation("tipos_qrcode.gps_desc") }
  ]

  return (
    <Container
      $padding={mediaQuery}>
      <TextoTitulo
        $fontsize={mediaQuery}
        $margin={mediaQuery}>
        {translation("tipos_qrcode.titulo")}
      </TextoTitulo>
      <Content
        $width={mediaQuery}
        $justifycontent={mediaQuery}
        $padding={!mediaQuery}
        $flexwrap={!!mediaQuery}
        $gap={mediaQuery}>
        {listaTiposQrcode.map((item: any) => (
          <CardQrcode
            key={item.titulo}
            icone={item.icone}
            texto={item.texto}
            titulo={item.titulo} />
        ))}
      </Content>
    </Container>
  )
}

export default TiposQrcode
