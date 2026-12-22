import { storage, Tracker } from '@youknown/utils/src'

interface ReportParams {
  event: string
  payload?: Record<string, any>
  [key: string]: any
}

const tracker = new Tracker({
  url: '/proxy/common/report',
  formatter(paramsList) {
    return {
      token: storage.local.get<string>('token') ?? '',
      data: paramsList
    }
  }
})

export function report<T extends ReportParams>(params: T) {
  if (import.meta.env.DEV) {
    return
  }
  tracker.track(params)
}

export function reportInstant<T extends ReportParams>(params: T) {
  if (import.meta.env.DEV) {
    return
  }
  tracker.track(params, true)
}
