import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from "react-leaflet"
import React, { useRef, useState } from 'react';
import { Autocomplete } from "@mui/material";
import * as Yup from 'yup'
import { Botao, FormStyled, TextoInformativo } from "./styles";
import { useHooks } from "../../hooks/useHooks";
import TextFieldUnform from "../UnformComponents/TextField";
import { setFormGps, updateFormSelecionado } from "../../redux/forms/action";
import { AccordionIconQrCode } from "../AccordeonIconQrCode";
import { setGerarIcon } from "../../redux/iconQrcode";
import { apiAutocomplete } from "../../api/placesAutocomplete";

interface DadosGps {
  endereco: string
}

interface IEndereco {
  address: {
    city: string;
    city_district: string;
    construction: string;
    continent: string;
    country: string;
    country_code: string;
    house_number: string;
    neighbourhood: string;
    postcode: string;
    public_building: string;
    state: string;
    suburb: string;
  }
  boundingbox: string[];
  class: string;
  display_name: string;
  importance: number;
  lat: string;
  licence: string;
  lon: string;
  osm_id: string;
  osm_type: string;
  place_id: string;
  svg: string;
  type: string;
}

export function FormGps() {

  const formRef = useRef<any | null>(null)
  const { mediaQuery, translation, dispatch } = useHooks()
  const [listaLugares, setListaLugares] = useState<IEndereco[]>([]);
  const [carregando, setCarregando] = useState(false)
  const [lat, setlat] = useState(-15.7995244)
  const [lng, setlon] = useState(-47.86409514458715)
  const [timer, setTimer] = useState(0)

  const EventosMapa = () => {
    const map = useMap()
    useMapEvents({
      click(e) {
        setlat(e.latlng.lat)
        setlon(e.latlng.lng)
      },
    })
    map.setView([lat, lng], 13)
    setInterval(function () {
      map.invalidateSize();
    }, 100);
    return (
      <Marker
        position={[lat, lng]} />
    )
  }

  const textoModificado = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCarregando(true)
    clearTimeout(timer)
    setListaLugares([])
    const newTimer = window.setTimeout(() => {
      apiAutocomplete(event.target.value)
        .then((response) => {
          setListaLugares(response.data)
          setCarregando(false)
        })
    }, 1000)
    setTimer(newTimer)
  }

  const validacaoDeCampos = Yup.object().shape({
    endereco: Yup.string().required(translation("validacao.campo_obrigatorio"))
  })

  const gerarQrcode = async (dados: DadosGps) => {
    formRef.current.setErrors({})
    try {
      await validacaoDeCampos.validate(dados, { abortEarly: false })
      dispatch(updateFormSelecionado({ formSelecionado: "gps" }))
      dispatch(setFormGps({ latitude: lat.toString(), longitude: lng.toString() }))
      dispatch(setGerarIcon(true))
      console.log(lat.toString(), lng.toString())
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        const message: any = {}
        error.inner.forEach(err => {
          message[err.path!] = err.message
        })
        formRef.current.setErrors(message)
      }
    }
  }

  return (
    <FormStyled
      placeholder={""} 
      ref={formRef}
      $margin={mediaQuery}
      $height={mediaQuery}
      $width={mediaQuery}
      $padding={mediaQuery}
      $alignitens={mediaQuery}
      onSubmit={gerarQrcode}>
      <Autocomplete
        fullWidth
        className="autocomplete"
        options={listaLugares.map(option => ({
          id: option.place_id,
          label: option.display_name,
          lat: option.lat,
          lon: option.lon
        }))}
        onChange={(_event, value) => {
          if (value !== null) {
            setlat(parseFloat(value!.lat))
            setlon(parseFloat(value!.lon))
          }
        }}
        isOptionEqualToValue={(option, value) => (
          option.id === value.id ||
          option.lat === value.lat ||
          option.lon === value.lon ||
          option.label === value.label)}
        filterOptions={listPlace => listPlace}
        loading={carregando}
        loadingText={translation("form_gps.carregando")}
        noOptionsText={translation("form_gps.nenhuma_encontrada")}
        renderOption={(props, option) => (
          <li {...props} key={option.id}>
            {option.label}
          </li>
        )}
        renderInput={(params) => (
          <TextFieldUnform
            {...params}
            onChange={(event) => {
              textoModificado(event)
            }}
            titulo={translation("form_gps.endereco")}
            name="endereco"
            variant="outlined"
            placeholder={translation("form_gps.escreva_endereco")} />
        )} />
      <TextoInformativo>
        {translation("form_gps.info")}
      </TextoInformativo>
      <MapContainer
        className="map-container"
        center={[lat, lng]}
        zoom={13}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <EventosMapa />
      </MapContainer>
      <AccordionIconQrCode />
      <Botao
        type="submit">
        {translation("botao.botao_gerar")}
      </Botao>
    </FormStyled>

  )
}
