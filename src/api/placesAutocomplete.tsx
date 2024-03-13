import axios, { AxiosPromise } from 'axios';

export const autocomplete = (input: string): AxiosPromise<Object> => axios.get(" https://nominatim.openstreetmap.org/search?", {
  params: {
    q: input,
    format: "json",
    addressdetails: "addressdetails",
  }
})

export const apiAutocomplete = async (input: string) => {
  try {
    const resposta = await autocomplete(input)
    return resposta
  } catch (error: Error | any) {
    return error.response?.data
  }
}
