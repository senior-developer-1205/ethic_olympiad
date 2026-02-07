import axios, { AxiosError, AxiosInstance, AxiosResponse, CreateAxiosDefaults, InternalAxiosRequestConfig } from 'axios'
import { getCookie } from 'cookies-next';
import queryString from 'query-string'

const config: CreateAxiosDefaults = {
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
  paramsSerializer: (params) => queryString.stringify(params),
}

const axiosClient: AxiosInstance = axios.create(config)

axiosClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const authToken = getCookie('managementToken')
    if (authToken) {
      config.headers['Authorization'] = `${authToken}`
    }
    
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

axiosClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response
  },
  (error: AxiosError) => {
    throw error
  }
)


const axiosClientJudge: AxiosInstance = axios.create(config)

axiosClientJudge.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const authToken = getCookie('judgeToken')
    if (authToken) {
      config.headers['Authorization'] = `${authToken}`
    }
    
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

axiosClientJudge.interceptors.response.use(
  (response: AxiosResponse) => {
    return response
  },
  (error: AxiosError) => {
    throw error
  }
)
export { axiosClient, axiosClientJudge }
